# JLPT Study Studio

Practice Japanese at JLPT levels N5 through N2. Search study cards, mark topics as reviewed and take a five-question quiz at each level. Your browser saves your progress and theme locally.

## Run locally

Use Python 3.9 or newer. The server uses only the Python standard library.

```sh
git clone https://github.com/aditya99648-byte/JLPT-Study-Studio.git
cd JLPT-Study-Studio
python app.py
```

Open [Study Studio](http://127.0.0.1:8000) and select a level. Use Ctrl+C in the terminal to stop the server.

## Optional Gemini quizzes

1. Get a key from [Google AI Studio](https://aistudio.google.com/apikey).
2. Open **Quick Quiz → Customize quiz** and enter your key. Alternatively, set the `GEMINI_API_KEY` environment variable before starting Python.
3. Choose a topic and 5 or 10 questions, then select **Generate new quiz**. Answer a question to see its explanation.

The local server sends generation requests to Google. API usage may incur charges. Keep keys out of source files. To select another compatible model, set `GEMINI_MODEL` before starting the server.

Generated answers may contain mistakes. Select **Use built-in quiz** to practice without an API key.

## Deploy on Render

Open [Deploy to Render](https://render.com/deploy?repo=https://github.com/aditya99648-byte/JLPT-Study-Studio), connect this repository and apply the Blueprint. The configuration selects the free plan. After the build succeeds, open the service URL shown in the dashboard.

The hosted quiz generator requires each visitor to enter their own Gemini key. Shared server keys are used only in local mode. Keys entered in the website are passed through the server to Google and are held in the input field until cleared or reloaded.

The server uses Render's PORT and RENDER_EXTERNAL_URL environment variables to bind its listener and accept requests from the service's HTTPS origin. Custom domains require updating the allowed origin configuration.

Current validation covers JavaScript syntax and simulated Gemini responses. Live Gemini generation still requires an API key.
