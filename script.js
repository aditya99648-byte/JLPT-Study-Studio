// JLPT Master Study Hub - JavaScript

const D = {
  n5: {
    topics: [
      {id:'n5-h',t:'Hiragana',i:'あ',c:'46 + combos',render:()=>{
        const base=[['あ','a'],['い','i'],['う','u'],['え','e'],['お','o'],['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko'],['さ','sa'],['し','shi'],['す','su'],['せ','se'],['そ','so'],['た','ta'],['ち','chi'],['つ','tsu'],['て','te'],['と','to'],['な','na'],['に','ni'],['ぬ','nu'],['ね','ne'],['の','no'],['は','ha'],['ひ','hi'],['ふ','fu'],['へ','he'],['ほ','ho'],['ま','ma'],['み','mi'],['む','mu'],['め','me'],['も','mo'],['や','ya'],['ゆ','yu'],['よ','yo'],['ら','ra'],['り','ri'],['る','ru'],['れ','re'],['ろ','ro'],['わ','wa'],['を','wo'],['ん','n']];
        const dak=[['が','ga'],['ぎ','gi'],['ぐ','gu'],['げ','ge'],['ご','go'],['ざ','za'],['じ','ji'],['ず','zu'],['ぜ','ze'],['ぞ','zo'],['だ','da'],['ぢ','ji'],['づ','zu'],['で','de'],['ど','do'],['ば','ba'],['び','bi'],['ぶ','bu'],['べ','be'],['ぼ','bo'],['ぱ','pa'],['ぴ','pi'],['ぷ','pu'],['ぺ','pe'],['ぽ','po']];
        const yoon=[['きゃ','kya'],['きゅ','kyu'],['きょ','kyo'],['しゃ','sha'],['しゅ','shu'],['しょ','sho'],['ちゃ','cha'],['ちゅ','chu'],['ちょ','cho'],['にゃ','nya'],['にゅ','nyu'],['にょ','nyo'],['ひゃ','hya'],['ひゅ','hyu'],['ひょ','hyo'],['みゃ','mya'],['みゅ','myu'],['みょ','myo'],['りゃ','rya'],['りゅ','ryu'],['りょ','ryo'],['ぎゃ','gya'],['ぎゅ','gyu'],['ぎょ','gyo'],['じゃ','ja'],['じゅ','ju'],['じょ','jo'],['びゃ','bya'],['びゅ','byu'],['びょ','byo'],['ぴゃ','pya'],['ぴゅ','pyu'],['ぴょ','pyo']];
        const mk=(a)=>`<div class="kana-g">${a.map(([ch,ro])=>`<div class="kana-c"><div class="ch">${ch}</div><div class="ro">${ro}</div></div>`).join('')}</div>`;
        return `<div class="sec-t">Basic 46</div>${mk(base)}<div class="sec-t">Dakuten & Handakuten</div>${mk(dak)}<div class="sec-t">Combination Sounds (Yoon)</div>${mk(yoon)}`;
      }},
      {id:'n5-k',t:'Katakana',i:'ア',c:'46 + combos',render:()=>{
        const base=[['ア','a'],['イ','i'],['ウ','u'],['エ','e'],['オ','o'],['カ','ka'],['キ','ki'],['ク','ku'],['ケ','ke'],['コ','ko'],['サ','sa'],['シ','shi'],['ス','su'],['セ','se'],['ソ','so'],['タ','ta'],['チ','chi'],['ツ','tsu'],['テ','te'],['ト','to'],['ナ','na'],['ニ','ni'],['ヌ','nu'],['ネ','ne'],['ノ','no'],['ハ','ha'],['ヒ','hi'],['フ','fu'],['ヘ','he'],['ホ','ho'],['マ','ma'],['ミ','mi'],['ム','mu'],['メ','me'],['モ','mo'],['ヤ','ya'],['ユ','yu'],['ヨ','yo'],['ラ','ra'],['リ','ri'],['ル','ru'],['レ','re'],['ロ','ro'],['ワ','wa'],['ヲ','wo'],['ン','n']];
        const mk=(a)=>`<div class="kana-g">${a.map(([ch,ro])=>`<div class="kana-c"><div class="ch">${ch}</div><div class="ro">${ro}</div></div>`).join('')}</div>`;
        return `<div class="sec-t">Basic 46</div>${mk(base)}<div class="ex-box"><div class="jp2">コーヒー、テレビ、インド、コンピューター</div><div class="en">Foreign words in katakana</div></div>`;
      }},
      {id:'n5-p',t:'Particles',i:'は',c:'12 core',render:()=>{
        const pts=[['は (wa)','Topic marker','わたしはがくせいです。'],['が (ga)','Subject / emphasis','ねこがいます。'],['を (wo)','Direct object','みずをのみます。'],['に (ni)','Time / destination','7じにおきます。'],['へ (e)','Direction','がっこうへいきます。'],['で (de)','Place of action','がっこうでべんきょうします。'],['の (no)','Possession','わたしのほん'],['と (to)','And / with','ともだちといきます。'],['も (mo)','Also','わたしもがくせいです。'],['から (kara)','From','9じから。'],['まで (made)','Until','5じまで。'],['か (ka)','Question marker','がくせいですか。']];
        return `<div class="part-g">${pts.map(([p,u,e])=>`<div class="part-c"><div class="pt">${p}</div><div class="pu">${u}</div><div class="pe">${e}</div></div>`).join('')}</div>`;
      }},
      {id:'n5-v',t:'Verbs',i:'行',c:'18 core',render:()=>{
        const v=[['行きます','いきます','go'],['来ます','きます','come'],['帰ります','かえります','return'],['食べます','たべます','eat'],['飲みます','のみます','drink'],['見ます','みます','see / watch'],['聞きます','ききます','listen / ask'],['読みます','よみます','read'],['書きます','かきます','write'],['話します','はなします','speak'],['買います','かいます','buy'],['します','します','do'],['勉強します','べんきょうします','study'],['寝ます','ねます','sleep'],['起きます','おきます','wake up'],['会います','あいます','meet'],['あります','あります','there is (object)'],['います','います','there is (person/animal)']];
        return mkTbl(['Japanese','Reading','Meaning'],v)+`<div class="sec-t">Conjugation Pattern</div><div class="gram"><div class="pat">たべます → たべません → たべました → たべませんでした</div><div class="mean2">eat → don't eat → ate → didn't eat</div></div>`;
      }},
      {id:'n5-a',t:'Adjectives',i:'大',c:'い & な types',render:()=>{
        const iadj=[['おおきい','big','おおきくない'],['ちいさい','small','ちいさくない'],['あたらしい','new','あたらしくない'],['ふるい','old','ふるくない'],['たかい','expensive / tall','たかくない'],['やすい','cheap','やすくない'],['おいしい','delicious','おいしくない'],['おもしろい','interesting','おもしろくない'],['かわいい','cute','かわいくない']];
        const nadj=[['きれい','beautiful','きれいな'],['しずか','quiet','しずかな'],['にぎやか','lively','にぎやかな'],['げんき','energetic','げんきな'],['すき','like','すきな'],['きらい','dislike','きらいな'],['じょうず','good at','じょうずな'],['へた','bad at','へたな']];
        return `<div class="sec-t">い-adjectives</div>`+mkTbl(['Dictionary','Negative','Meaning'],iadj)+`<div class="sec-t">な-adjectives</div>`+mkTbl(['Dictionary','+Noun','Meaning'],nadj);
      }},
      {id:'n5-kj',t:'Kanji',i:'漢',c:'~80 characters',render:()=>{
        const k=[['一','いち','one'],['二','に','two'],['三','さん','three'],['四','よん','four'],['五','ご','five'],['六','ろく','six'],['七','なな','seven'],['八','はち','eight'],['九','きゅう','nine'],['十','じゅう','ten'],['人','ひと','person'],['日','ひ','day/sun'],['月','つき','month/moon'],['火','ひ','fire'],['水','みず','water'],['木','き','tree'],['金','かね','money'],['土','つち','earth'],['山','やま','mountain'],['川','かわ','river'],['年','とし','year'],['時','とき','time'],['分','ふん','minute'],['前','まえ','before'],['後','あと','after'],['父','ちち','father'],['母','はは','mother'],['子','こ','child'],['男','おとこ','man'],['女','おんな','woman'],['友','とも','friend'],['上','うえ','up'],['下','した','down'],['中','なか','middle'],['外','そと','outside'],['右','みぎ','right'],['左','ひだり','left'],['東','ひがし','east'],['西','にし','west'],['南','みなみ','south'],['北','きた','north']];
        return `<div class="kanji-g">${k.map(([c,r,m])=>`<div class="kanji-i"><div class="kc">${c}</div><div class="kr">${r}</div><div class="km">${m}</div></div>`).join('')}</div>`;
      }},
      {id:'n5-vo',t:'Vocabulary',i:'語',c:'~800 words',render:()=>{
        const v=[['わたし','watashi','I'],['あなた','anata','you'],['せんせい','sensei','teacher'],['がくせい','gakusei','student'],['ともだち','tomodachi','friend'],['かぞく','kazoku','family'],['がっこう','gakkou','school'],['いえ','ie','house'],['えき','eki','station'],['みせ','mise','shop'],['びょういん','byouin','hospital'],['ぎんこう','ginkou','bank'],['ほん','hon','book'],['かばん','kaban','bag'],['くるま','kuruma','car'],['でんしゃ','densha','train'],['みず','mizu','water'],['ごはん','gohan','rice/meal'],['えいが','eiga','movie'],['おんがく','ongaku','music']];
        return mkTbl(['Japanese','Reading','Meaning'],v);
      }},
      {id:'n5-g',t:'Grammar',i:'文',c:'10 core patterns',render:()=>{
        const g=[['X は Y です','X is Y (polite)','わたしはがくせいです。'],['X は Y じゃありません','X is not Y','わたしはがくせいじゃありません。'],['X ですか','Is X?','がくせいですか。'],['これ/それ/あれ/どれ','this/that/that/which','これはほんです。'],['この/その/あの/どの + N','this/that/that/which + noun','このほん'],['Place に Thing が あります','There is (object)','つくえのうえにほんがあります。'],['Person は Thing が すきです','Person likes thing','わたしはすしがすきです。'],['Verbてください','Please do','たべてください。'],['Verbてもいいです','You may','はいってもいいです。'],['Verbてはいけません','You must not','ここでたべてはいけません。']];
        return g.map(([p,m,e])=>`<div class="gram"><div class="pat">${p}</div><div class="mean2">${m}</div><div class="ex2">${e}</div></div>`).join('');
      }}
    ],
    quiz: [
      {q:'What does 「わたしはがくせいです」 mean?',o:['I am a teacher','I am a student','You are a student','I am not a student'],a:1},
      {q:'Which particle marks the topic?',o:['が','を','は','に'],a:2},
      {q:'What is the negative of たべます?',o:['たべません','たべました','たべない','たべなかった'],a:0},
      {q:'「ねこがいます」 — what does が mark?',o:['Object','Topic','Subject','Location'],a:2},
      {q:'Which means "delicious"?',o:['おもしろい','おいしい','たかい','やすい'],a:1}
    ]
  },
  n4: {
    topics: [
      {id:'n4-g1',t:'Verb Forms',i:'変',c:'て-form, past, potential',render:()=>{
        const g=[['Verbて-form','Connective form','たべて、みて、して'],['Verbた-form','Past casual','たべた、みた、した'],['Verbない-form','Negative casual','たべない、みない、しない'],['Verbられる','Potential (can do)','たべられる、みられる'],['Verbさせる','Causative (make/let)','たべさせる、みさせる'],['Verbられる (passive)','Passive','たべられる、みられる']];
        return g.map(([p,m,e])=>`<div class="gram"><div class="pat">${p}</div><div class="mean2">${m}</div><div class="ex2">${e}</div></div>`).join('');
      }},
      {id:'n4-g2',t:'Grammar Patterns',i:'文',c:'20+ patterns',render:()=>{
        const g=[['〜たいです','Want to do','すしを食べたいです。'],['〜ながら','While doing','音楽を聞きながら勉強します。'],['〜あとで','After doing','食べたあとで、出かけます。'],['〜前に','Before doing','寝る前に、本を読みます。'],['〜ている','Ongoing/result state','今、本を読んでいます。'],['〜ておく','Do in advance','明日のために準備しておきます。'],['〜てみる','Try doing','新しいレストランに行ってみます。'],['〜てしまう','Complete/regret','宿題を終わってしまいました。'],['〜すぎる','Too much','食べすぎました。'],['〜やすい/にくい','Easy/hard to do','この本は読みやすいです。'],['〜そうです (hearsay)','I heard that','雨が降るそうです。'],['〜そうです (appearance)','Looks like','おいしそうです。'],['〜ようです','It seems that','彼は学生のようです。'],['〜らしいです','Apparently / typical of','子供らしいです。'],['〜のに','Even though','寒いのに、窓を開けています。'],['〜ば','If / conditional','雨が降れば、出かけません。'],['〜ために','In order to','早く起きるために、目覚ましをセットします。'],['〜ようにする','Make an effort to','毎日運動するようにしています。'],['〜ことにする','Decide to','日本語を勉強することにしました。'],['〜ことになる','It has been decided','来月、出張することになりました。']];
        return g.map(([p,m,e])=>`<div class="gram"><div class="pat">${p}</div><div class="mean2">${m}</div><div class="ex2">${e}</div></div>`).join('');
      }},
      {id:'n4-p',t:'Particles',i:'助',c:'Advanced usage',render:()=>{
        const p=[['でも','Even / also / or something','コーヒーでも飲みますか。'],['しか〜ない','Only / nothing but','お金が百円しかありません。'],['ほど','Degree / extent','日本語は思ったほど難しくないです。'],['さえ','Even / if only','漢字さえ覚えれば、大丈夫です。'],['でも (question)','Anything / something','何か食べたいものでもありますか。'],['ながらも','Even though','知りながらも、言いませんでした。'],['につれて','As / in proportion to','年をとるにつれて、忘れやすくなりました。'],['に対して','Toward / against','彼に対して、失礼でした。'],['にとって','For / to','私にとって、大切なものです。'],['として','As','先生として働いています。'],['について','About / concerning','日本について話します。'],['によって','By / depending on','人によって意見が違います。']];
        return `<div class="part-g">${p.map(([pt,u,e])=>`<div class="part-c"><div class="pt">${pt}</div><div class="pu">${u}</div><div class="pe">${e}</div></div>`).join('')}</div>`;
      }},
      {id:'n4-k',t:'Kanji',i:'字',c:'~170 characters',render:()=>{
        const k=[['言','いう/こと','say'],['語','ご','language'],['読','よむ','read'],['書','かく','write'],['聞','きく','listen'],['食','たべる','eat'],['飲','のむ','drink'],['見','みる','see'],['行','いく/おこなう','go/do'],['来','くる','come'],['思','おもう','think'],['知','しる','know'],['話','はなす','speak'],['働','はたらく','work'],['住','すむ','live'],['死','しぬ','die'],['病','やまい','sickness'],['院','いん','institution'],['員','いん','member'],['会','かい/あう','meet'],['社','しゃ','company'],['店','みせ','shop'],['駅','えき','station'],['道','みち','road'],['国','くに','country'],['市','し','city'],['町','まち','town'],['村','むら','village'],['世界','せかい','world'],['地','ち','ground'],['図','ず','diagram'],['画','が','picture'],['紙','かみ','paper'],['電','でん','electricity'],['車','くるま','car'],['門','もん','gate'],['室','しつ','room'],['台','だい','stand'],['所','ところ','place'],['場','ば','place']];
        return `<div class="kanji-g">${k.map(([c,r,m])=>`<div class="kanji-i"><div class="kc">${c}</div><div class="kr">${r}</div><div class="km">${m}</div></div>`).join('')}</div>`;
      }},
      {id:'n4-v',t:'Vocabulary',i:'単',c:'~1,500 words',render:()=>{
        const v=[['趣味','しゅみ','hobby'],['興味','きょうみ','interest'],['経験','けいけん','experience'],['準備','じゅんび','preparation'],['注意','ちゅうい','attention/caution'],['関係','かんけい','relationship'],['理由','りゆう','reason'],['方法','ほうほう','method'],['目的','もくてき','purpose'],['計画','けいかく','plan'],['約束','やくそく','promise'],['規則','きそく','rule'],['習慣','しゅうかん','habit'],['文化','ぶんか','culture'],['社会','しゃかい','society'],['政治','せいじ','politics'],['経済','けいざい','economy'],['法律','ほうりつ','law'],['環境','かんきょう','environment'],['自然','しぜん','nature']];
        return mkTbl(['Japanese','Reading','Meaning'],v);
      }}
    ],
    quiz: [
      {q:'What does 〜たいです express?',o:['Want to do','Have done','Must do','Can do'],a:0},
      {q:'「雨が降るそうです」 means?',o:['It looks like rain','It is raining','It rained','I heard it will rain'],a:3},
      {q:'What does 〜ながら mean?',o:['After','While','Before','Because'],a:1},
      {q:'「お金が百円しかありません」 — what does しか mean?',o:['Only','About','More than','Approximately'],a:0},
      {q:'What is the potential form of 食べる?',o:['食べられる','食べさせる','食べた','食べない'],a:0}
    ]
  },
  n3: {
    topics: [
      {id:'n3-g1',t:'Intermediate Grammar',i:'中',c:'Complex patterns',render:()=>{
        const g=[['〜わけではない',"It doesn't mean that",'彼が悪いわけではない。'],['〜わけにはいかない','Cannot afford to','今日は早く帰るわけにはいかない。'],['〜ものだ','Express emotion / general truth','時間のたつのは早いものだ。'],['〜ことだ','Should / advice','もっと勉強することだ。'],['〜はずだ','Should be / expected','彼はもう来たはずだ。'],['〜はずがない','Cannot be','彼が嘘をつくはずがない。'],['〜に違いない','Must be / no doubt','彼が犯人に違いない。'],['〜に決まっている','Definitely','彼に決まっている。'],['〜きり','Only / just','一度きりのチャンス。'],['〜っぱなし','Left in a state','窓を開けっぱなしにした。'],['〜がち','Tend to / prone to','病気がちだ。'],['〜気味','Slightly / -ish','風邪気味だ。'],['〜つつある','In the process of','日本の経済は回復しつつある。'],['〜つつも','Even though','知りつつも、黙っていた。'],['〜かけだ','Half- / in the middle of','食べかけのケーキ。'],['〜がたい','Difficult to','信じがたい話だ。'],['〜にくい','Hard to','理解しにくい。'],['〜やすい','Easy to','壊れやすい。'],['〜すぎる','Too much','飲みすぎた。'],['〜放題','As much as one likes','食べ放題。']];
        return g.map(([p,m,e])=>`<div class="gram"><div class="pat">${p}</div><div class="mean2">${m}</div><div class="ex2">${e}</div></div>`).join('');
      }},
      {id:'n3-g2',t:'Compound Grammar',i:'複',c:'Sentence connectors',render:()=>{
        const g=[['〜一方で','On one hand / while','彼は優しい一方で、厳しいこともある。'],['〜反面','On the contrary','便利な反面、危険もある。'],['〜とはいえ','That said / however','高いとはいえ、買う価値がある。'],['〜からといって','Just because','安いからといって、質が悪いわけではない。'],['〜ばかりか','Not only but also','彼は日本語ばかりか、英語も話せる。'],['〜どころか','Far from','彼は助けてくれるどころか、邪魔した。'],['〜ながらも','Even though','小さいながらも、力がある。'],['〜ものの','Although','約束したものの、守れなかった。'],['〜くせに','Even though / and yet','知っているくせに、教えてくれない。'],['〜のに','Even though','努力したのに、合格できなかった。'],['〜としても','Even if','雨が降ってとしても、出かける。'],['〜にしても','Even if / even for','初心者にしては、上手だ。'],['〜にせよ','Whether or not','行くにせよ行かないにせよ、連絡してください。'],['〜にしろ','Whether or not','好きにしろ嫌いにしろ、食べなさい。'],['〜かどうか','Whether or not','彼が来るかどうか、わからない。'],['〜か〜ないかのうちに','No sooner than','立つか立たないかのうちに、倒れた。']];
        return g.map(([p,m,e])=>`<div class="gram"><div class="pat">${p}</div><div class="mean2">${m}</div><div class="ex2">${e}</div></div>`).join('');
      }},
      {id:'n3-k',t:'Kanji',i:'漢',c:'~370 characters',render:()=>{
        const k=[['政','せい','government'],['治','ち/おさめる','rule'],['策','さく','plan'],['議','ぎ','deliberation'],['案','あん','plan'],['協','きょう','cooperation'],['調','ちょう/しらべる','investigate'],['査','さ','inspect'],['検','けん','examine'],['討','とう','discuss'],['論','ろん','theory'],['証','しょう','proof'],['認','にん/みとめる','recognize'],['評','ひょう','evaluate'],['批','ひ','criticism'],['判','はん','judge'],['裁','さい','judge'],['決','けつ/きめる','decide'],['解','かい/とく','solve'],['釈','しゃく','explanation']];
        return `<div class="kanji-g">${k.map(([c,r,m])=>`<div class="kanji-i"><div class="kc">${c}</div><div class="kr">${r}</div><div class="km">${m}</div></div>`).join('')}</div>`;
      }},
      {id:'n3-v',t:'Vocabulary',i:'語',c:'~3,750 words',render:()=>{
        const v=[['影響','えいきょう','influence'],['責任','せきにん','responsibility'],['判断','はんだん','judgment'],['改善','かいぜん','improvement'],['発展','はってん','development'],['貢献','こうけん','contribution'],['達成','たっせい','achievement'],['確保','かくほ','securing'],['維持','いじ','maintenance'],['拡大','かくだい','expansion'],['縮小','しゅくしょう','reduction'],['統合','とうごう','integration'],['分離','ぶんり','separation'],['比較','ひかく','comparison'],['対照','たいしょう','contrast'],['類似','るいじ','similarity'],['差異','さい','difference'],['変化','へんか','change'],['転換','てんかん','conversion'],['進歩','しんぽ','progress']];
        return mkTbl(['Japanese','Reading','Meaning'],v);
      }}
    ],
    quiz: [
      {q:'What does 〜わけではない mean?',o:['It must be',"It doesn't mean that",'It is expected','It is decided'],a:1},
      {q:'「彼はもう来たはずだ」 — what does はず express?',o:['Obligation','Expectation','Ability','Prohibition'],a:1},
      {q:'What does 〜っぱなし mean?',o:['Start doing','Left in a state','Finish doing','Try doing'],a:1},
      {q:'「安いからといって」 means?',o:['Because it is cheap','Just because it is cheap','Although it is cheap','If it is cheap'],a:1},
      {q:'What does 〜がち express?',o:['Easy to','Tend to','Too much','Half-done'],a:1}
    ]
  },
  n2: {
    topics: [
      {id:'n2-g1',t:'Advanced Grammar',i:'上',c:'Nuanced expressions',render:()=>{
        const g=[['〜を皮切りに','Starting with','新製品を皮切りに、次々と発売する。'],['〜を禁じえない','Cannot help but','彼の努力を見て、感動を禁じえない。'],['〜を余儀なくされる','Be forced to','台風のため、出発を延期を余儀なくされた。'],['〜をものともせず','Without being deterred by','困難をものともせず、前に進む。'],['〜ずにはいられない','Cannot help but','彼の話を聞いて、笑わずにはいられない。'],['〜ないことには','Unless','行かないことには、わからない。'],['〜ないことはない','Not impossible','やってみないことはない。'],['〜ずくめ','Nothing but / full of','いいことずくめの一日だった。'],['〜だらけ','Covered in / full of','間違いだらけの作文。'],['〜の至り','Extreme / utmost','光栄の至りです。'],['〜極まりない','Extremely','残念極まりない。'],['〜のなんのって','Extremely / terribly','忙しいのなんのって。'],['〜というものだ','Express realization','時間というものは早いものだ。'],['〜というものではない','Not always true','お金があれば幸せだというものではない。'],['〜ものなら','If one could','できるものなら、やってみたい。'],['〜ものか','Never / absolutely not','あんな人の言うことを聞くものか。'],['〜ともなると','When it comes to','大人ともなると、責任が増える。'],['〜ともなれば','When it comes to','社長ともなれば、忙しいだろう。'],['〜や否や','As soon as','彼は部屋に入るや否や、泣き出した。'],['〜そばから','As soon as / no sooner than','覚えるそばから忘れる。']];
        return g.map(([p,m,e])=>`<div class="gram"><div class="pat">${p}</div><div class="mean2">${m}</div><div class="ex2">${e}</div></div>`).join('');
      }},
      {id:'n2-g2',t:'Business & Formal',i:'敬',c:'Keigo & formal',render:()=>{
        const g=[['お〜になる','Honorific (do)','お読みになる、お帰りになる'],['〜れる/られる','Honorific passive','先生が来られる。'],['〜させていただく','Humble (do)','説明させていただきます。'],['〜いたす','Humble do','お手伝いいたします。'],['〜申し上げる','Humble say','お礼を申し上げます。'],['〜存じる','Humble know','存じております。'],['〜拝見する','Humble see','拝見させていただきます。'],['〜伺う','Humble ask/visit','明日伺います。'],['〜まいる','Humble go/come','今からまいります。'],['〜おる','Humble be','東京におります。'],['〜ております','Humble progressive','準備しております。'],['〜でいらっしゃる','Honorific be','社長でいらっしゃいますか。'],['〜ていらっしゃる','Honorific progressive','お待ちしていらっしゃいます。'],['〜なさい','Polite imperative','早くお帰りなさい。'],['〜くださいませ','Very polite request','お座りくださいませ。'],['〜次第','As soon as','着次第、連絡します。'],['〜かたがた','While / on the occasion of','お礼かたがた、伺いました。'],['〜かねない','Might / possibly','彼は怒るかねない。'],['〜かねる','Unable to / hesitate','お引き受けしかねます。'],['〜がち','Prone to / tend to','忘れがちだ。']];
        return g.map(([p,m,e])=>`<div class="gram"><div class="pat">${p}</div><div class="mean2">${m}</div><div class="ex2">${e}</div></div>`).join('');
      }},
      {id:'n2-k',t:'Kanji',i:'字',c:'~1,000 characters',render:()=>{
        const k=[['優','ゆう/やさしい','superior/kind'],['秀','しゅう','excellent'],['傑','けつ','excellence'],['偉','い/えらい','great'],['豪','ごう','magnificent'],['雄','ゆう','male/hero'],['雌','めす/し','female'],['妙','みょう','strange'],['奇','き','odd'],['怪','かい/あやしい','suspicious'],['異','い/ことなる','different'],['殊','しゅ/ことに','particularly'],['特','とく','special'],['独','どく/ひとり','alone'],['孤','こ','orphan'],['寡','か','widow'],['寂','さび/じゃく','lonely'],['静','せい/しずか','quiet'],['穏','おん/おだやか','calm']];
        return `<div class="kanji-g">${k.map(([c,r,m])=>`<div class="kanji-i"><div class="kc">${c}</div><div class="kr">${r}</div><div class="km">${m}</div></div>`).join('')}</div>`;
      }},
      {id:'n2-v',t:'Vocabulary',i:'単',c:'~6,000 words',render:()=>{
        const v=[['徹底的','てっていてき','thorough'],['積極的','せっきょくてき','active'],['消極的','しょうきょくてき','passive'],['客観的','きゃっかんてき','objective'],['主観的','しゅかんてき','subjective'],['具体的','ぐたいてき','concrete'],['抽象的','ちゅうしょうてき','abstract'],['必然的','ひつぜんてき','inevitable'],['偶然的','ぐうぜんてき','accidental'],['相対的','そうたいてき','relative'],['絶対的','ぜったいてき','absolute'],['暫定的','ざんていてき','tentative'],['恒久的','こうきゅうてき','permanent'],['一時的','いちじてき','temporary'],['永久的','えいきゅうてき','permanent'],['暫時的','ざんじてき','momentary'],['恒常的','こうじょうてき','constant'],['断続的','だんぞくてき','intermittent'],['継続的','けいぞくてき','continuous'],['持続的','じぞくてき','sustainable']];
        return mkTbl(['Japanese','Reading','Meaning'],v);
      }}
    ],
    quiz: [
      {q:'What does 〜を禁じえない mean?',o:['Cannot prohibit','Cannot help but feel','Must prohibit','Should avoid'],a:1},
      {q:'「お読みになる」 is what type of speech?',o:['Humble','Honorific','Casual','Vulgar'],a:1},
      {q:'What does 〜次第 mean?',o:['Because','As soon as','Although','Unless'],a:1},
      {q:'「準備しております」 is what form?',o:['Casual','Humble progressive','Honorific','Passive'],a:1},
      {q:'What does 〜かねない express?',o:['Cannot do','Might possibly','Must not','Should not'],a:1}
    ]
  }
};

function mkTbl(h, rows) {
  return `<div class="vlist"><div class="vrow h">${h.map(x=>`<div>${x}</div>`).join('')}</div>${rows.map(r=>`<div class="vrow">${r.map((c,i)=>`<div class="${i===0?'jp':i===1?'rom':'mean'}">${c}</div>`).join('')}</div>`).join('')}</div>`;
}

let curL = 'n5', curM = 'study', qIdx = 0, qScore = 0, qAns = false;

function readProgress() {
  try { return JSON.parse(localStorage.getItem('jlpt_prog') || '{}'); } catch(e) { return {}; }
}

function saveProgress(progress) {
  try { localStorage.setItem('jlpt_prog', JSON.stringify(progress)); } catch(e) {}
}

function levelName(level) { return ({n5:'Beginner',n4:'Elementary',n3:'Intermediate',n2:'Advanced'})[level]; }

function swL(l) {
  resetQuizSource();
  curL = l;
  try { localStorage.setItem('jlpt_level', l); } catch(e) {}
  document.querySelectorAll('.tab').forEach(t=>{
    const active = t.dataset.l===l;
    t.classList.toggle('on', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.stat').forEach(t=>t.classList.toggle('selected', t.dataset.level===l));
  document.getElementById('sessionMessage').textContent = `${levelName(l)} · ${D[l].topics.length} topics to explore`;
  if (curM === 'quiz') swM('quiz');
  else render();
}

function swM(m) {
  custom.classList.toggle('hid', m !== 'quiz');
  if (m === 'study') resetQuizSource();
  curM = m;
  document.querySelectorAll('.mode').forEach(b=>{
    const active = b.dataset.m===m;
    b.classList.toggle('on', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.getElementById('studyA').classList.toggle('hid', m==='quiz');
  document.getElementById('quizA').classList.toggle('hid', m==='study');
  document.getElementById('emptyState').classList.add('hid');
  document.querySelector('.search-wrap').classList.toggle('hid', m==='quiz');
  if(m==='quiz'){ qIdx=0; qScore=0; renderQuiz(); }
  else { render(); }
}

function render() {
  const area = document.getElementById('studyA');
  const data = D[curL];
  const progress = readProgress();
  area.innerHTML = data.topics.map((t,i)=>`
    <div class="card" id="c-${curL}-${i}" style="--i:${i}">
      <div class="card-h">
        <button class="card-trigger" type="button" aria-expanded="false" onclick="tog('c-${curL}-${i}')">
        <div class="card-h-l">
          <div class="card-icon">${t.i}</div>
          <div>
            <span class="card-t">${t.t}</span>
            <span class="card-c">${t.c}</span>
          </div>
        </div>
        <svg class="card-ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div class="card-actions">
          <button class="complete-btn ${progress[`c-${curL}-${i}`]?'done':''}" type="button" onclick="event.stopPropagation();markDone('c-${curL}-${i}')" aria-pressed="${!!progress[`c-${curL}-${i}`]}"><span class="check">${progress[`c-${curL}-${i}`]?'✓':'○'}</span>${progress[`c-${curL}-${i}`]?'Reviewed':'Mark reviewed'}</button>
        </div>
      </div>
      <div class="card-b"><div class="card-b-inner"><div class="card-in">${t.render()}</div></div></div>
    </div>
  `).join('');
  filterCards(document.getElementById('search').value);
}

function tog(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('on');
  const head = el.querySelector('.card-trigger');
  head.setAttribute('aria-expanded', el.classList.contains('on') ? 'true' : 'false');
}

function markDone(id) {
  const openIds = [...document.querySelectorAll('#studyA .card.on')].map(card=>card.id);
  const progress = readProgress();
  progress[id] = !progress[id];
  saveProgress(progress);
  render();
  openIds.forEach(openId=>{
    const card=document.getElementById(openId);
    if(card){card.classList.add('on');card.querySelector('.card-trigger').setAttribute('aria-expanded','true');}
  });
  updateStats();
}

function filterCards(query) {
  const q = query.trim().toLocaleLowerCase();
  let visible = 0;
  document.querySelectorAll('#studyA .card').forEach(card=>{
    const match = !q || card.textContent.toLocaleLowerCase().includes(q);
    card.classList.toggle('hid', !match);
    if (match) visible++;
  });
  document.getElementById('emptyState').classList.toggle('hid', visible>0 || !q || curM==='quiz');
  document.getElementById('clearSearch').hidden = !q;
}

function continueStudying() {
  swM('study');
  document.getElementById('search').value='';
  filterCards('');
  const cards = [...document.querySelectorAll('#studyA .card')];
  const progress = readProgress();
  const next = cards.find(card=>!progress[card.id]) || cards[0];
  if (next) {
    next.classList.add('on');
    next.querySelector('.card-trigger').setAttribute('aria-expanded','true');
    next.scrollIntoView({behavior:'smooth',block:'center'});
  }
}

function renderQuiz() {
  const data = (generated || D[curL].quiz);
  if(qIdx >= data.length) {
    document.getElementById('quizA').innerHTML = `
      <div class="quiz-a">
        <div class="quiz-result-icon">${qScore===data.length?'✦':'✓'}</div>
        <div class="quiz-q">${qScore===data.length?'Perfect session!':'Quiz complete'}</div>
        <div class="quiz-sc">You got ${qScore} out of ${data.length} correct</div>
        <div class="quiz-result-copy">${qScore===data.length?'Excellent work. Your recall is looking sharp.':'Keep practicing — every review makes it stick.'}</div>
        <button class="quiz-next" onclick="swM('quiz')">Try again ↗</button>
      </div>`;
    return;
  }
  const q = data[qIdx];
  document.getElementById('quizA').innerHTML = `
    <div class="quiz-a">
      <div class="quiz-sc">QUESTION ${qIdx+1} OF ${data.length} <span>·</span> SCORE ${qScore}</div>
      <div class="quiz-progress"><span style="width:${(qIdx/data.length)*100}%"></span></div>
      <div class="quiz-q">${safeText(q.q)}</div>
      <div class="quiz-o">${q.o.map((o,i)=>`<button class="quiz-opt" onclick="ans(${i})">${safeText(o)}</button>`).join('')}</div>
      <div id="qfb" aria-live="polite"></div>
      <button class="quiz-next" id="qnext" style="display:none" onclick="nextQ()">${qIdx===data.length-1?'See results':'Next question'} <span aria-hidden="true">→</span></button>
    </div>`;
  qAns = false;
}

function ans(i) {
  if(qAns) return;
  qAns = true;
  const q = (generated || D[curL].quiz)[qIdx];
  const opts = document.querySelectorAll('.quiz-opt');
  opts.forEach((b,idx)=>{
    if (idx === q.a || idx === i) b.classList.add(idx===q.a?'ok':'ng');
    b.disabled = true;
  });
  if(i===q.a) qScore++;
  const fb = document.getElementById('qfb');
  fb.className = 'quiz-fb ' + (i===q.a?'ok':'ng');
  fb.textContent = i===q.a?'Correct — nice work!':'Not quite. The answer is: ' + q.o[q.a];
  if (q.why) fb.textContent += ' ' + q.why;
  document.getElementById('qnext').style.display = 'block';
}

function nextQ() { qIdx++; renderQuiz(); }

function updateStats() {
  const p = readProgress();
  let completed = 0, totalTopics = 0;
  ['n5','n4','n3','n2'].forEach(l=>{
    const total = D[l].topics.length;
    totalTopics += total;
    let done = 0;
    for(let i=0;i<total;i++) if(p['c-'+l+'-'+i]) done++;
    completed += done;
    const pct = Math.round((done/total)*100);
    document.getElementById('s'+l.toUpperCase()).textContent = pct+'%';
    document.getElementById('b'+l.toUpperCase()).style.width = pct+'%';
  });
  const pct = totalTopics ? Math.round(completed/totalTopics*100) : 0;
  document.getElementById('topicsDone').textContent = `${completed} of ${totalTopics}`;
  document.getElementById('overallPct').textContent = `${pct}%`;
  document.getElementById('overallRing').style.setProperty('--pct',`${pct}%`);
}

document.getElementById('search').addEventListener('input', function() { filterCards(this.value); });
document.getElementById('clearSearch').addEventListener('click',()=>{document.getElementById('search').value='';filterCards('');document.getElementById('search').focus();});
document.getElementById('resetSearch').addEventListener('click',()=>{document.getElementById('search').value='';filterCards('');});
document.getElementById('continueBtn').addEventListener('click',continueStudying);
document.querySelectorAll('.stat').forEach(stat=>stat.addEventListener('click',()=>{swL(stat.dataset.level);document.getElementById('studyTitle').scrollIntoView({behavior:'smooth',block:'start'});}));
const savedTheme = (()=>{try{return localStorage.getItem('jlpt_theme');}catch(e){return null;}})();
if(savedTheme==='dark') document.documentElement.dataset.theme='dark';
document.getElementById('themeIcon').textContent=document.documentElement.dataset.theme==='dark'?'☀':'☾';
document.getElementById('themeToggle').setAttribute('aria-label',document.documentElement.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode');
document.getElementById('themeToggle').addEventListener('click',()=>{
  const dark=document.documentElement.dataset.theme!=='dark';
  document.documentElement.dataset.theme=dark?'dark':'light';
  document.getElementById('themeIcon').textContent=dark?'☀':'☾';
  document.getElementById('themeToggle').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
  try{localStorage.setItem('jlpt_theme',dark?'dark':'light');}catch(e){}
});
document.addEventListener('keydown',event=>{
  if(event.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){event.preventDefault();document.getElementById('search').focus();}
  if(event.key==='Escape'&&document.activeElement.id==='search'){document.getElementById('search').value='';filterCards('');document.getElementById('search').blur();}
});
try { const savedLevel=localStorage.getItem('jlpt_level'); if(D[savedLevel]) curL=savedLevel; } catch(e) {}
const custom = document.getElementById('custom');
const notice = document.getElementById('notice');
const generateButton = document.getElementById('generate');
let generated = null;
let revision = 0;

function resetQuizSource() {
  revision++;
  generated = null;
  notice.textContent = '';
  generateButton.disabled = false;
}

document.getElementById('original').onclick = () => {
  resetQuizSource();
  swM('quiz');
};

document.getElementById('generator').onsubmit = async event => {
  event.preventDefault();
  const requestId = ++revision;
  generateButton.disabled = true;
  notice.textContent = 'Generating questions…';
  try {
    const response = await fetch('/quiz', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        key: document.getElementById('apiKey').value.trim(),
        level: curL,
        topic: document.getElementById('topic').value,
        count: Number(document.getElementById('count').value)
      })
    });
    const result = await response.json();
    if (revision !== requestId) return;
    if (!response.ok || !result.questions) {
      notice.textContent = result.error || 'Generation failed. Please try again.';
      return;
    }
    generated = result.questions;
    notice.textContent = 'New quiz ready. AI answers can contain mistakes.';
    swM('quiz');
  } catch {
    if (revision === requestId) notice.textContent = 'Run python app.py and open http://127.0.0.1:8000';
  } finally {
    if (revision === requestId) generateButton.disabled = false;
  }
};

function safeText(value) {
  const span = document.createElement('span');
  span.textContent = value;
  return span.innerHTML;
}

swL(curL);
updateStats();
