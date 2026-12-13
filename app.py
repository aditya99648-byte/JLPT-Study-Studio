"""Run locally with python app.py."""
import json
import os
import secrets
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from urllib.error import HTTPError

ROOT = Path(__file__).resolve().parent
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
FILES = {"index.html": "text/html", "styles.css": "text/css", "script.js": "text/javascript"}
PORT = int(os.getenv("PORT", "8000"))
PUBLIC_URL = os.getenv("RENDER_EXTERNAL_URL", "").rstrip("/")
ALLOWED_ORIGINS = {PUBLIC_URL} if PUBLIC_URL else {
    f"http://127.0.0.1:{PORT}", f"http://localhost:{PORT}"
}
ALLOWED_HOSTS = {urlsplit(origin).netloc for origin in ALLOWED_ORIGINS}
FIELDS = {
    "q": {"type": "string"},
    "o": {"type": "array", "items": {"type": "string"}, "minItems": 4, "maxItems": 4},
    "a": {"type": "integer", "minimum": 0, "maximum": 3},
    "why": {"type": "string"}
}


def generate(data):
    level, topic, count = data["level"], data["topic"], data["count"]
    if level not in ("n5", "n4", "n3", "n2") or count not in (5, 10):
        raise ValueError
    if topic not in ("Mixed", "Grammar", "Vocabulary", "Kanji", "Particles", "Reading"):
        raise ValueError
    key = data.get("key") or (os.getenv("GEMINI_API_KEY") if not PUBLIC_URL else None)
    if not key:
        return {"error": "Enter a Gemini API key in Customize quiz."}
    prompt = (f"Create {count} distinct original JLPT {level.upper()} {topic} questions. "
              "Use Japanese examples with clear English instructions. Include any passage in q. "
              "Give four plausible options o with exactly one correct choice, vary its zero-based "
              "index a. Explain the answer briefly in English in why. "
              f"Vary situations and vocabulary for session {secrets.token_hex(4)}.")
    schema = {"type": "array", "minItems": count, "maxItems": count,
              "items": {"type": "object", "properties": FIELDS, "required": list(FIELDS)}}
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseMimeType": "application/json", "responseJsonSchema": schema}}
    request = Request(URL, json.dumps(body).encode(),
                      {"Content-Type": "application/json", "x-goog-api-key": key})
    with urlopen(request, timeout=60) as response:
        parts = json.load(response)["candidates"][0]["content"]["parts"]
    rows = json.loads("".join(p["text"] for p in parts if not p.get("thought")))
    if not isinstance(rows, list) or len(rows) != count:
        raise ValueError
    seen = set()
    for row in rows:
        options = row["o"]
        if not isinstance(options, list) or len(options) != 4:
            raise ValueError
        if not all(isinstance(s, str) and s.strip() for s in [row["q"], row["why"], *options]):
            raise ValueError
        if len(set(s.strip() for s in options)) != 4 or row["q"].strip() in seen:
            raise ValueError
        if type(row["a"]) is not int or row["a"] not in range(4):
            raise ValueError
        seen.add(row["q"].strip())
    return {"questions": rows}


class Handler(BaseHTTPRequestHandler):
    def reply(self, body, mime="application/json", status=200):
        self.send_response(status)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Frame-Options", "DENY")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        filename = self.path[1:] or "index.html"
        if filename not in FILES:
            return self.send_error(404)
        self.reply((ROOT / filename).read_bytes(), FILES[filename])

    def do_POST(self):
        host = self.headers.get("Host")
        if (self.path != "/quiz" or host not in ALLOWED_HOSTS
                or self.headers.get("Origin") not in ALLOWED_ORIGINS
                or self.headers.get_content_type() != "application/json"):
            return self.send_error(403)
        try:
            size = int(self.headers.get("Content-Length", 0))
            if not 0 < size <= 4096:
                return self.send_error(413)
            result = generate(json.loads(self.rfile.read(size)))
        except HTTPError as exc:
            result = {"error": {400: "Check your Gemini key and model settings.",
                                403: "Check API key permissions.", 404: "Set GEMINI_MODEL to an available model.",
                                429: "Gemini quota reached. Try again later."}.get(exc.code, "Gemini request failed.")}
        except (ValueError, TypeError, IndexError, KeyError, AttributeError, OSError):
            result = {"error": "Could not load a valid quiz. Check your connection and try again."}
        self.reply(json.dumps(result).encode(), status=400 if "error" in result else 200)


if __name__ == "__main__":
    print(PUBLIC_URL or f"Open http://127.0.0.1:{PORT}")
    ThreadingHTTPServer(("0.0.0.0" if PUBLIC_URL else "127.0.0.1", PORT), Handler).serve_forever()
