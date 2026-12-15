# Style per language

All languages:
- Formal register, B2B and confident. Short sentences.
- No exclamation marks unless English has one.
- Prices stay in the English currency and amount (e.g. `$29`). Only the formatting follows the language, and only where code formats it (`dateLocale` in `lib/i18n/config.js`).
- Dates written in prose follow the local format below. Frontmatter `date` is never changed.
- Buttons and calls to action: use the form given per language. Keep it the same across the site.

## es Spanish
- Register: **tú** (informal, per client decision): "Regístrate", "tu proyecto". Keep "su/sus" only for third parties (customers, roles, products). "Vea" → "Mira".
- Buttons: infinitive or tú imperative ("Empieza", "Crea tu plan"), matching existing es.json.
- Punctuation: opening ¿ and ¡. Quotes « » or " " as in existing text.
- Date: 10 de diciembre de 2026.

## fr French
- Register: **vous**.
- Buttons: infinitive ("Commencer", "Créer mon plan").
- Punctuation: non-breaking space before : ; ? ! and inside « guillemets ».
- Date: 10 décembre 2026. Numbers: 1 000,50.

## de German
- Register: **Sie** (capitalized, also Ihr/Ihnen).
- Buttons: infinitive ("Jetzt starten", "Bauplan erstellen").
- Nouns: capitalized. Compounds: hyphenate English parts (KI-App-Builder, Coding-Agent).
- Quotes: „…".
- Date: 10. Dezember 2026. Numbers: 1.000,50.

## it Italian
- Register: **Lei** in prose ("il Suo progetto" may be written lowercase "suo" in modern UI; pick lowercase and stay consistent).
- Buttons: infinitive ("Iniziare" is stiff; use noun or infinitive like "Crea il blueprint" → prefer "Creare il blueprint").
- Quotes: « » or " ".
- Date: 10 dicembre 2026. Numbers: 1.000,50.

## id Indonesian (Bahasa Indonesia)
- Register: **Anda** (capital A).
- Buttons: imperative verb ("Mulai", "Buat blueprint").
- No plurals by reduplication unless needed. Keep sentences plain.
- Date: 10 Desember 2026. Numbers: 1.000,50.

## tr Turkish
- Register: **siz** ("projenizi", "-iniz" endings).
- Buttons: infinitive/noun ("Başlayın", "Plan oluştur" → prefer polite "Plan oluşturun").
- Apostrophe before suffixes on proper names: Think4Ever'ı, GitHub'a.
- Date: 10 Aralık 2026. Numbers: 1.000,50.

## vi Vietnamese
- Register: **quý vị** for a general audience, **bạn** is too casual. In UI microcopy, drop the pronoun.
- Buttons: verb first ("Bắt đầu", "Tạo bản thiết kế").
- Keep every diacritic. Never strip tones.
- Date: 10 tháng 12, 2026. Numbers: 1.000,50.

## da Danish
- Register: **du** with a polite, professional tone. Formal "De" reads as old-fashioned in Danish B2B. Confirmed by the user (11 Dec 2026): use du.
- Buttons: imperative ("Kom i gang", "Opret blueprint").
- Compounds written together (kodningsagent).
- Date: 10. december 2026. Numbers: 1.000,50.

## sv Swedish
- Register: **du** with a professional tone. "Ni" reads as old-fashioned in Sweden. Confirmed by the user (11 Dec 2026): use du.
- Buttons: imperative ("Kom igång", "Skapa blueprint").
- Date: 10 december 2026. Numbers: 1 000,50.

## fi Finnish
- Register: neutral formal. Avoid pronouns where possible (passive or infinitive), else **te**.
- Buttons: imperative or noun ("Aloita", "Luo blueprint").
- Inflect foreign names with a colon after abbreviations (API:n, MCP:tä) and a plain suffix after words (GitHubiin).
- Date: 10. joulukuuta 2026. Numbers: 1 000,50.

## bg Bulgarian
- Register: **Вие** (capitalized when addressing the reader).
- Buttons: imperative plural ("Започнете", "Създайте план").
- Quotes: „…". Cyrillic only. Never mix Latin look-alike letters.
- Date: 10 декември 2026 г. Numbers: 1 000,50.

## ja Japanese
- Register: **です・ます** in prose. UI buttons use short noun or verb forms ("始める", "ブループリントを作成").
- No spaces between Japanese words. One half-width space between Japanese and Latin words is optional; follow the existing style in the file (prefer none: "Think4Everで").
- Punctuation: 「」 for quotes, 、 。, full-width ！？ only if English uses them.
- Use katakana for loan words given in the glossary. Don't add furigana.
- Date: 2026年12月10日. Numbers: 1,000.50.

## ko Korean
- Register: **합니다체** for prose, **-세요** for instructions and buttons ("시작하세요" or short "시작하기").
- Spacing (띄어쓰기) per standard Korean rules.
- Date: 2026년 12월 10일. Numbers: 1,000.50.

## ar Arabic (RTL)
- Register: Modern Standard Arabic, formal, addressing the reader in the masculine/plural-neutral form common in software ("ابدأ", or plural "ابدؤوا" for headings addressed to teams; pick one per file and keep it).
- Keep Latin product names and code left-to-right inside the Arabic sentence. Never transliterate brand names.
- Use Arabic punctuation: ، ؛ ؟. Western digits (0-9) for prices, versions and code. Arabic-Indic digits are not used.
- Do not add tatweel (ـ) or diacritics (tashkeel) except where needed to disambiguate.
- Date: 10 ديسمبر 2026.
- Check the rendered page: text is right-aligned, and lists, arrows and the menu are mirrored.

## pt Portuguese (Brazil)
- Register: **você** ("Cadastre-se", "seu projeto"). Formal B2B tone, direct and confident; do not use "tu".
- Buttons: infinitive or polite imperative ("Começar", "Criar blueprint").
- Quotes: double quotation marks " ".
- Date: 10 de dezembro de 2026. Numbers: 1.000,50.

## ru Russian
- Register: **вы** (lowercase, formal). Buttons: imperative plural ("Начните", "Создайте план").
- Quotes: «…». Dash: em dash with spaces. Cyrillic only; never mix Latin look-alike letters. Keep "ё" optional (use "е").
- Date: 10 декабря 2026 г. Numbers: 1 000,50.

## hr Croatian
- Register: **vi** (lowercase, formal plural). Buttons: imperative plural ("Započnite", "Izradite plan"). Standard Croatian, ijekavian; avoid Serbianisms ("tisuća" not "hiljada", "tjedan" not "nedelja", "zrak"/"sustav" not "vazduh"/"sistem").
- Quotes: „…“. Dash: en/em dash with spaces. Latin script with č ć đ š ž (never c/d/s/z substitutes).
- Date: 10. prosinca 2026. (genitive month: siječnja, veljače, ožujka, travnja, svibnja, lipnja, srpnja, kolovoza, rujna, listopada, studenoga, prosinca). Numbers: 1.000,50. readTime: "5 min čitanja".

## zh Simplified Chinese
- Register: formal B2B, address the reader as 您 in prose and headings; UI buttons use short verb phrases ("开始使用", "创建蓝图").
- Simplified characters only (zh-CN). No spaces between Chinese words; one half-width space between Chinese and Latin words or numbers ("使用 Think4Ever 构建").
- Punctuation: full-width ，。：；！？、 and 「」 is NOT used; use “…” for quotes. Keep ASCII punctuation inside code and URLs.
- Date: 2026年12月10日. Numbers: 1,000.50. readTime: "5 分钟阅读".

## nl Dutch
- Register: **u** / **uw** ("Registreer u", "uw project"), formal and confident B2B tone.
- Buttons: infinitive or short noun phrase ("Aan de slag", "Blueprint maken").
- Compounds follow standard Dutch spelling, hyphenated when joining English abbreviations or brand prefixes (AI-appbouwer, coding-agent, niet-beursgenoteerd).
- Quotes: double quotation marks " ".
- Date: 10 december 2026 (lowercase month name). Numbers: 1.000,50. readTime: "5 min leestijd".

## el Greek
- Register: **εσείς** (formal plural, lowercase). Buttons: imperative plural ("Ξεκινήστε", "Δημιουργήστε σχέδιο"). Modern standard Greek, monotonic (no polytonic accents).
- Quotes: «…». Dash: en/em dash with spaces. Keep tonos on every stressed word (never drop accents); no accent on monosyllables except ή/πού/πώς where required.
- Date: 10 Δεκεμβρίου 2026 (genitive month: Ιανουαρίου, Φεβρουαρίου, Μαρτίου, Απριλίου, Μαΐου, Ιουνίου, Ιουλίου, Αυγούστου, Σεπτεμβρίου, Οκτωβρίου, Νοεμβρίου, Δεκεμβρίου). Numbers: 1.000,50. readTime: "5 λεπτά ανάγνωσης".

## bn Bangla (Bengali, Bangladesh standard)
- Register: **আপনি** (formal, B2B). Standard Bangla (শুদ্ধ চলিত ভাষা), not Kolkata dialect words: write "সফটওয়্যার", "ডেভেলপার", not sadhu bhasha. Verbs in the আপনি form ("করুন", "শুরু করুন", "তৈরি করুন").
- Buttons: polite imperative ("শুরু করুন", "ব্লুপ্রিন্ট তৈরি করুন"). Keep them short.
- Digits: **Western digits 0-9** everywhere (numbers, prices, versions, dates), identical to English. Dates: "10 ডিসেম্বর, 2026" (comma after the month, as Intl bn-BD formats it; months: জানুয়ারি, ফেব্রুয়ারি, মার্চ, এপ্রিল, মে, জুন, জুলাই, আগস্ট, সেপ্টেম্বর, অক্টোবর, নভেম্বর, ডিসেম্বর). Number grouping: 1,000.50 (international, same as English). readTime: "5 মিনিটের পড়া".
- Quotes: double quotation marks " ". Sentence end: "।" (danda), not ".". Keep "?" and "!". Comma ",". Never end a Bangla sentence with ".".
- Technical terms that Bangladeshi developers say in English stay in English script (API, SDK, deploy, commit, repository, branch, prompt, token) unless the glossary gives a Bangla term. Do not coin literal Bangla words for them.
- Fonts: Noto Sans Bengali. No spaces inside compounds that should be joined; keep Bangla grammar (SOV).

## uk Ukrainian
- Register: **ви** (lowercase, formal). Buttons: imperative plural ("Почніть", "Створіть план").
- Quotes: «…». Dash: em dash with spaces. Cyrillic only; never mix Latin look-alike letters. Use the Ukrainian letters і ї є ґ (never Russian ы э ъ ё). Apostrophe: ' (e.g. Ім'я, застосунок).
- Date: 10 грудня 2026 р. (genitive month: січня, лютого, березня, квітня, травня, червня, липня, серпня, вересня, жовтня, листопада, грудня). Numbers: 1 000,50. readTime: "5 хв читання".

## ro Romanian
- Register: **dumneavoastră** form, but avoid the pronoun: use imperative plural ("Începeți", "Creați un blueprint") and "vă/vi". Never mix tu and dvs.
- Diacritics: always ă â î ș ț (comma-below, never cedilla ş ţ). Never drop them.
- Quotes: „…” (low-high). Dash: em dash with spaces. Decimal comma, thousands with a space or dot: 1.000,50.
- Date: 10 decembrie 2026 (no "r."). Months: ianuarie, februarie, martie, aprilie, mai, iunie, iulie, august, septembrie, octombrie, noiembrie, decembrie. readTime: "5 min de citit".
- "blueprint" is neuter: un blueprint, blueprintul, blueprinturi. Keep English tech words Romanian devs use (deploy, commit, repository, branch, prompt, token) but inflect: "repository-ul".
- Plural "de" rule: 20 de aplicații, 5 aplicații.

## hi Hindi
- Register: **आप** (formal, confident B2B tone). Modern standard Hindi (खड़ी बोली), polite आप-form verbs ("करें", "शुरू करें", "बनाएँ"). Avoid heavy Sanskritized calques where Indian developers naturally use transliterated tech words.
- Buttons: polite imperative or concise action phrase ("शुरू करें", "ब्लूप्रिंट बनाएँ"). Keep them short.
- Digits: **Western digits 0-9** everywhere (numbers, prices, versions, dates), identical to English.
- Dates: "10 दिसंबर 2026" (months: जनवरी, फरवरी, मार्च, अप्रैल, मई, जून, जुलाई, अगस्त, सितंबर, अक्टूबर, नवंबर, दिसंबर). Number grouping: 1,000.50. readTime: "5 मिनट का पठन".
- Quotes: double quotation marks " ". Sentence end in Hindi prose: poorna viram "।" (keep "?" and "!", comma ","). Never end a Hindi sentence with ".".
- Tech terms Indian developers say in English keep English script for acronyms and UI click labels (`API`, `SDK`, `CLI`, `MCP`, `AI`, `Upload a ZIP`) and Devanagari (`ब्लूप्रिंट`, `कोडिंग एजेंट`, `कोडबेस`, `रिपॉजिटरी`, `ब्रांच`, `डिप्लॉय`, `प्रॉम्प्ट`, `टोकन`) cleanly integrated in Hindi grammar (SOV).
- Fonts: Noto Sans Devanagari.

## hu Hungarian
- Register: **önözés** (formal, B2B): "Ön" pronoun avoided where possible; use 3rd-person polite or imperative plural-free forms ("Kezdje el", "Hozzon létre tervet"). Never mix tegezés and önözés.
- Letters: always á é í ó ö ő ú ü ű (ő and ű are double-acute, never õ or û). Never drop accents.
- Quotes: „…” (low-high). Dash: en dash with spaces (–). Decimal comma, thousands with a space: 1 000,50.
- Date: 2026. december 10. (year first, lowercase month, trailing dot). Months: január, február, március, április, május, június, július, augusztus, szeptember, október, november, december. readTime: "5 perc olvasás".
- Agglutinative: add suffixes to English keep-terms with a hyphen ("a blueprint-et", "az API-t", "a repository-ban").
- Buttons: imperative, short ("Kezdés", "Létrehozás").
- What's New `month` labels are capitalised ("Október 2026") even though months are lowercase in running text.
- UI labels the reader clicks (Publish, Import, Fix findings) stay in English in tutorials; role/tab names too.

## ms Malay (Bahasa Melayu, Malaysia)
- Register: **Anda** (capital A), standard formal-neutral B2B. No Indonesian forms (use "pangkalan", "perisian", "pengguna", not "basis", "peranti lunak"-id variants); no slang or "kau/awak".
- Buttons: short imperative ("Mulakan", "Cipta blueprint"). Prefix forms: me-/ber-/pe-…-an used normally.
- Plural: no reduplication unless needed (Malay nouns are not pluralised by default).
- Quotes: "…". Dash: en dash with spaces. Numbers: 1,000.50 (comma thousands, point decimal). Currency "RM".
- Date: 10 Disember 2026. Months: Januari, Februari, Mac, April, Mei, Jun, Julai, Ogos, September, Oktober, November, Disember. readTime: "5 min bacaan".
- English keep-terms take no suffixes; use "untuk", "bagi", "dengan" around them.
- UI labels the reader clicks stay in English in tutorials.

## fil Filipino (Tagalog-based, Philippines)
- Register: polite-neutral B2B, second person singular "mo" / "iyong" (not "ka po", no "po/opo"). Natural business Filipino: common tech terms stay in English ("deploy", "workflow", "feature"); do not coin deep-Tagalog words ("salaysayan", "kompyuter" only if needed).
- Buttons: short imperative with -um-/mag- verbs ("Magsimula", "Gumawa ng blueprint"). Keep UI labels short.
- Linking: "ng" for of/object marker, "sa" for to/in/at, "na/-ng" ligature ("bagong feature", "awtomatikong proseso"). English keep-terms take no suffixes; use "ng", "sa", "para sa" around them.
- Quotes: "…". Dash: en dash with spaces. Numbers: 1,000.50 (comma thousands, point decimal). Prices stay in `$`.
- Date: 10 Disyembre 2026. Months: Enero, Pebrero, Marso, Abril, Mayo, Hunyo, Hulyo, Agosto, Setyembre, Oktubre, Nobyembre, Disyembre. readTime: "5 min na pagbabasa".
- UI labels the reader clicks stay in English in tutorials.

## hy Armenian (Eastern Armenian, Armenia)
- Register: formal plural "Դուք" (you), B2B; avoid the pronoun where the verb carries it. Never mix "դու" and "Դուք".
- Script: Armenian. Product names, acronyms, code, UI labels the reader clicks and tool names stay in Latin (API, MCP, Think4Ever, Living Blueprint in tutorials/UI). Common nouns use Armenian: կոդ, հավելված, ծրագրավորող, օգտատեր.
- Buttons: short imperative, plural-polite ("Սկսել", "Ստեղծել blueprint"). Keep UI strings short.
- Quotes: «…». Dash: en dash with spaces. Numbers: 1 000,50 (space thousands, comma decimal) only where the English uses separators; keep `$` prices as in English.
- Date (blog `date`): must equal Node ICU hy-AM output: "20 հոկտեմբերի, 2026 թ." (day, genitive lowercase month, year with "թ."). Months: հունվարի, փետրվարի, մարտի, ապրիլի, մայիսի, հունիսի, հուլիսի, օգոստոսի, սեպտեմբերի, հոկտեմբերի, նոյեմբերի, դեկտեմբերի. Tutorial dates stay ISO. readTime: "5 րոպե ընթերցանություն".
- What's New `month` labels: Armenian nominative capitalised ("Դեկտեմբեր 2026").
- English keep-terms take Armenian case endings after a hyphen only when needed; prefer rephrasing ("API-ի", "MCP-ով").
- Fonts: Noto Sans Armenian (font key "armenian").
