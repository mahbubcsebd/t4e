// Approved showcase apps. One record per app; text is kept per language.
// Records come from the maker and the review team (status Approved only).
// tagline is the app's own words, so it is shown as written in every language.
// Optional per language: howBuilt (how it was built on Think4Ever), disclaimer.

export const SHOWCASE_APPS = [
  {
    slug: "plazo",
    image: "/images/showcase/plazo.png",
    gradient: ["#0E7C66", "#14A38B"],
    name: "Plazo",
    maker: "Tidal",
    makerType: "team",
    category: "health",
    events: ["hackathon-nov-2026"],
    added: "2026-11-28",
    featured: 2,
    prototype: "academic",
    language: "es",
    url: "https://cell-ssm-use1-0005.us.portal.think4ever.com/project-8804a3dabc/8be8e84d96/",
    tagline: "Sigue los plazos de tu EPS.",
    text: {
      en: {
        region: "Colombia",
        summary:
          "Shows patients and caregivers whether their health insurer is still within its legal deadline, with a green, amber or red light, and helps write the complaint.",
        audience: "Patients and caregivers in Colombia",
        problem:
          "In Colombia, an EPS (health insurer) has a legal deadline to answer a request for an authorization. Patients rarely know that deadline, so late answers go unchallenged.",
        built: [
          "Register a medical order by photo or by typing it in.",
          "A traffic light for each order: green on time, amber due soon, red late.",
          "When it is late, help preparing the complaint (PQRD) and the next step.",
          "Views for patients, caregivers and an admin who edits the deadline rules, plus easy reading and read-aloud.",
        ],
        disclaimer:
          "Academic prototype with fictional data and fictional EPS names. Not medical or legal advice.",
      },
      es: {
        region: "Colombia",
        summary:
          "Muestra a pacientes y cuidadores si su EPS sigue dentro del plazo legal, con un semáforo verde, ámbar o rojo, y ayuda a redactar la queja cuando se vence.",
        audience: "Pacientes y cuidadores en Colombia",
        problem:
          "En Colombia, una EPS tiene un plazo legal para responder una solicitud de autorización. Los pacientes casi nunca conocen ese plazo, así que las respuestas tardías no se reclaman.",
        built: [
          "Registrar una orden médica con una foto o escribiéndola.",
          "Un semáforo por orden: verde a tiempo, ámbar por vencer, rojo vencida.",
          "Cuando se vence, ayuda para preparar la queja (PQRD) y el siguiente paso.",
          "Vistas para pacientes, cuidadores y un administrador que edita las reglas de plazos, con lectura fácil y lectura en voz alta.",
        ],
        disclaimer:
          "Prototipo académico con datos y nombres de EPS ficticios. No es asesoría médica ni legal.",
      },
      fr: {
        region: "Colombie",
        summary:
          "Indique aux patients et aidants si leur assureur santé respecte encore son délai légal, via un feu vert, orange ou rouge, et aide à rédiger la réclamation en cas de retard.",
        audience: "Patients et aidants en Colombie",
        problem:
          "En Colombie, une EPS (assureur santé) dispose d'un délai légal pour répondre à une demande d'autorisation. Les patients connaissent rarement ce délai, si bien que les réponses tardives restent sans recours.",
        built: [
          "Enregistrer une ordonnance médicale par photo ou saisie manuelle.",
          "Un feu tricolore par demande\u00A0: vert dans les temps, orange bientôt échue, rouge en retard.",
          "En cas de retard, aide à préparer la réclamation (PQRD) et l'étape suivante.",
          "Vues pour patients, aidants et un administrateur qui édite les règles de délais, avec lecture facile et synthèse vocale.",
        ],
        disclaimer:
          "Prototype académique avec données et noms d'EPS fictifs. Ne constitue pas un avis médical ou juridique.",
      },
      de: {
        region: "Kolumbien",
        summary:
          "Zeigt Patienten und Angehörigen per grünem, gelbem oder rotem Signal, ob ihre Krankenversicherung noch in der gesetzlichen Frist liegt, und hilft beim Beschwerdebrief.",
        audience: "Patienten und Angehörige in Kolumbien",
        problem:
          "In Kolumbien hat eine EPS (Krankenversicherung) eine gesetzliche Frist für die Antwort auf einen Genehmigungsantrag. Patienten kennen diese Frist selten, sodass verspätete Antworten unbeanstandet bleiben.",
        built: [
          "Ärztliche Verordnung per Foto oder Direkteingabe erfassen.",
          "Eine Ampel für jeden Antrag: Grün im Zeitplan, Gelb bald fällig, Rot verspätet.",
          "Bei Verspätung Unterstützung beim Erstellen der Beschwerde (PQRD) und für den nächsten Schritt.",
          "Ansichten für Patienten, Angehörige und einen Administrator, der die Fristregeln pflegt — samt leichter Sprache und Vorlesefunktion.",
        ],
        disclaimer:
          "Akademischer Prototyp mit fiktiven Daten und fiktiven EPS-Namen. Keine medizinische oder rechtliche Beratung.",
      },
      it: {
        region: "Colombia",
        summary:
          "Mostra a pazienti e familiari se la loro assicurazione sanitaria è ancora entro il termine di legge, con un semaforo verde, giallo o rosso, e aiuta a redigere il reclamo.",
        audience: "Pazienti e familiari in Colombia",
        problem:
          "In Colombia una EPS (assicurazione sanitaria) ha un termine di legge per rispondere a una richiesta di autorizzazione. I pazienti raramente conoscono quel termine, quindi le risposte in ritardo non vengono contestate.",
        built: [
          "Registrare una prescrizione medica con una foto o digitandola.",
          "Un semaforo per ogni prescrizione: verde nei tempi, giallo in scadenza, rosso in ritardo.",
          "In caso di ritardo, aiuto nella preparazione del reclamo (PQRD) e nel passo successivo.",
          "Viste per pazienti, familiari e un amministratore che modifica le regole dei termini, più lettura facilitata e lettura ad alta voce.",
        ],
        disclaimer:
          "Prototipo accademico con dati fittizi e nomi di EPS fittizi. Non costituisce consulenza medica o legale.",
      },
      id: {
        region:
          "Kolombia",
        summary:
          "Menunjukkan kepada pasien dan pendamping apakah asuransi kesehatan mereka masih dalam batas waktu hukum, dengan lampu hijau, kuning, atau merah, dan membantu menyusun keluhan.",
        audience:
          "Pasien dan pendamping di Kolombia",
        problem:
          "Di Kolombia, EPS (perusahaan asuransi kesehatan) memiliki batas waktu hukum untuk menjawab permohonan otorisasi. Pasien jarang mengetahui batas waktu itu, sehingga jawaban yang terlambat tidak pernah dipersoalkan.",
        built: [
          "Mencatat resep atau perintah medis lewat foto atau dengan mengetiknya.",
          "Lampu lalu lintas untuk setiap perintah: hijau tepat waktu, kuning segera jatuh tempo, merah terlambat.",
          "Saat terlambat, bantuan menyiapkan keluhan (PQRD) dan langkah berikutnya.",
          "Tampilan untuk pasien, pendamping, dan administrator yang mengubah aturan batas waktu, plus mode baca mudah dan baca dengan suara.",
        ],
        disclaimer:
          "Prototipe akademik dengan data fiktif dan nama EPS fiktif. Bukan nasihat medis atau hukum.",
      },
      tr: {
        region:
          "Kolombiya",
        summary:
          "Hastalara ve bakıcılarına sağlık sigortacılarının yasal süre içinde olup olmadığını yeşil, sarı veya kırmızı ışıkla gösterir ve şikâyet yazmaya yardımcı olur.",
        audience:
          "Kolombiya'daki hastalar ve bakıcıları",
        problem:
          "Kolombiya'da bir EPS'in (sağlık sigortacısı) bir yetkilendirme talebini yanıtlamak için yasal bir süresi vardır. Hastalar bu süreyi nadiren bilir; bu yüzden geç gelen yanıtlara itiraz edilmez.",
        built: [
          "Tıbbi bir talimatı fotoğrafla veya elle yazarak kaydetme.",
          "Her talimat için bir trafik ışığı: yeşil zamanında, sarı yaklaşıyor, kırmızı gecikmiş.",
          "Gecikme olduğunda şikâyetin (PQRD) ve bir sonraki adımın hazırlanmasına yardım.",
          "Hastalar, bakıcılar ve süre kurallarını düzenleyen bir yönetici için görünümler; ayrıca kolay okuma ve sesli okuma.",
        ],
        disclaimer:
          "Kurgusal verilere ve kurgusal EPS adlarına sahip akademik prototip. Tıbbi veya hukuki tavsiye değildir.",
      },
      vi: {
        region: "Colombia",
        summary:
          "Cho bệnh nhân và người chăm sóc biết hãng bảo hiểm y tế còn trong thời hạn pháp lý hay không bằng đèn xanh, vàng hoặc đỏ, đồng thời hỗ trợ soạn đơn khiếu nại.",
        audience: "Bệnh nhân và người chăm sóc tại Colombia",
        problem:
          "Tại Colombia, mỗi công ty bảo hiểm y tế (EPS) có thời hạn pháp lý để phản hồi yêu cầu phê duyệt dịch vụ. Bệnh nhân hiếm khi nắm được thời hạn này nên các phản hồi chậm trễ thường không bị khiếu nại.",
        built: [
          "Ghi nhận chỉ định y tế bằng cách chụp ảnh hoặc nhập tay.",
          "Đèn tín hiệu cho từng chỉ định: xanh là đúng hạn, vàng là sắp đến hạn, đỏ là quá hạn.",
          "Khi bị quá hạn, hỗ trợ chuẩn bị đơn khiếu nại (PQRD) và bước xử lý tiếp theo.",
          "Giao diện riêng cho bệnh nhân, người chăm sóc và quản trị viên chỉnh sửa quy tắc thời hạn, kèm chế độ dễ đọc và đọc thành tiếng.",
        ],
        disclaimer:
          "Nguyên mẫu học thuật sử dụng dữ liệu giả định và tên EPS giả định. Không phải tư vấn y tế hay pháp lý.",
      },
      pt: {
        region: "Colômbia",
        summary:
          "Mostra a pacientes e cuidadores se o plano de saúde ainda está no prazo legal, com semáforo verde, amarelo ou vermelho, e ajuda a redigir a queixa.",
        audience: "Pacientes e cuidadores na Colômbia",
        problem:
          "Na Colômbia, uma EPS (operadora de saúde) tem prazo legal para responder a um pedido de autorização. Os pacientes raramente conhecem esse prazo, então atrasos ficam sem contestação.",
        built: [
          "Registrar uma solicitação médica por foto ou digitação.",
          "Um semáforo para cada pedido: verde no prazo, amarelo próximo do vencimento, vermelho em atraso.",
          "Quando há atraso, apoio para preparar a reclamação (PQRD) e o próximo passo.",
          "Visões para pacientes, cuidadores e um administrador que edita as regras de prazo, com leitura fácil e leitura em voz alta.",
        ],
        disclaimer:
          "Protótipo acadêmico com dados fictícios e nomes de EPS fictícios. Não constitui orientação médica ou jurídica.",
      },
      da: {
        region: "Colombia",
        summary:
          "Viser patienter og pårørende med et grønt, gult eller rødt lys, om deres sygesikring stadig er inden for sin lovbestemte frist, og hjælper med at skrive klagen.",
        audience: "Patienter og pårørende i Colombia",
        problem:
          "I Colombia har en EPS (sygesikring) en lovbestemt frist til at besvare en anmodning om godkendelse. Patienter kender sjældent den frist, så forsinkede svar forbliver uimodsagte.",
        built: [
          "Registrer en lægehenvisning med foto eller ved at taste den ind.",
          "Et trafiklys for hver henvisning: grøn til tiden, gul nærmer sig frist, rød forsinket.",
          "Når den er forsinket, hjælp til at forberede klagen (PQRD) og næste skridt.",
          "Visninger til patienter, pårørende og en administrator, der redigerer fristreglerne, samt letlæsning og oplæsning.",
        ],
        disclaimer:
          "Akademisk prototype med fiktive data og fiktive EPS-navne. Ikke medicinsk eller juridisk rådgivning.",
      },
      sv: {
        region: "Colombia",
        summary:
          "Visar patienter och anhöriga med grönt, gult eller rött ljus om deras försäkringsbolag fortfarande håller sin lagstadgade tidsfrist och hjälper till att skriva klagomålet.",
        audience: "Patienter och anhöriga i Colombia",
        problem:
          "I Colombia har en EPS (sjukförsäkringsbolag) en lagstadgad tidsfrist för att svara på en ansökan om godkännande. Patienter känner sällan till den tidsfristen, så sena svar förblir oemotsagda.",
        built: [
          "Registrera en medicinsk remiss via foto eller genom att skriva in den.",
          "Ett trafikljus för varje remiss: grönt i tid, gult nära förfallodag, rött försenat.",
          "Vid försening, hjälp med att förbereda klagomålet (PQRD) och nästa steg.",
          "Vyer för patienter, anhöriga och en administratör som ändrar tidsfristreglerna, plus lättläst läge och uppläsning.",
        ],
        disclaimer:
          "Akademisk prototyp med fiktiva data och fiktiva EPS-namn. Inte medicinsk eller juridisk rådgivning.",
      },
      fi: {
        region: "Kolumbia",
        summary:
          "Näyttää potilaille ja läheisille vihreällä, keltaisella tai punaisella liikennevalolla, onko sairausvakuutusyhtiö vielä lakisääteisessä määräajassa, ja auttaa laatimaan valituksen.",
        audience: "Potilaat ja läheiset Kolumbiassa",
        problem:
          "Kolumbiassa EPS:llä (sairausvakuutusyhtiöllä) on lakisääteinen määräaika vastata maksusitoumuspyyntöön. Potilaat tuntevat tämän määräajan harvoin, joten myöhästyneisiin vastauksiin ei puututa.",
        built: [
          "Lääkärin lähetteen kirjaaminen kuvalla tai kirjoittamalla tiedot käsin.",
          "Liikennevalo jokaiselle lähetteelle: vihreä ajoissa, keltainen pian erääntymässä, punainen myöhässä.",
          "Myöhästymistilanteessa apu valituksen (PQRD) ja seuraavan askeleen valmisteluun.",
          "Näkymät potilaille, läheisille ja määräaikasääntöjä muokkaavalle ylläpitäjälle sekä selkoluku ja ääneenluku.",
        ],
        disclaimer:
          "Akateeminen prototyyppi keksityllä datalla ja keksityillä EPS-nimillä. Ei lääketieteellistä tai oikeudellista neuvontaa.",
      },
      bg: {
        region: "Колумбия",
        summary:
          "Показва на пациентите и грижещите се за тях със зелен, жълт или червен сигнал дали здравната им каса все още е в законовия срок и помага за изготвянето на жалба.",
        audience: "Пациенти и близки в Колумбия",
        problem:
          "В Колумбия здравната каса (EPS) има законов срок за отговор по искане за разрешение. Пациентите рядко знаят този срок, затова закъснелите отговори остават без реакция.",
        built: [
          "Регистрирайте медицинско направление със снимка или чрез въвеждане на данните.",
          "Светофар за всяка поръчка: зелено навреме, жълто пред изтичане, червено просрочено.",
          "Когато срокът изтече — помощ за подготовка на жалбата (PQRD) и следващата стъпка.",
          "Изгледи за пациенти, грижещи се лица и администратор, който редактира правилата за срокове, плюс лесно четене и гласово четене.",
        ],
        disclaimer:
          "Академичен прототип с измислени данни и измислени имена на EPS. Не представлява медицински или правен съвет.",
      },
      uk: {
        region: "Колумбія",
        summary:
          "Показує пацієнтам і тим, хто за ними доглядає, зеленим, жовтим або червоним сигналом, чи вкладається їхній медичний страховик у встановлений законом строк, і допомагає скласти скаргу.",
        audience: "Пацієнти та особи, що доглядають за ними, у Колумбії",
        problem:
          "У Колумбії EPS (медичний страховик) має встановлений законом строк, щоб відповісти на запит про дозвіл. Пацієнти рідко знають про цей строк, тому прострочені відповіді залишаються без заперечень.",
        built: [
          "Реєстрація медичного направлення за фото або введенням вручну.",
          "Світлофор для кожного направлення: зелений — вчасно, жовтий — строк скоро спливає, червоний — прострочено.",
          "У разі прострочення — допомога зі складанням скарги (PQRD) і наступного кроку.",
          "Подання для пацієнтів, осіб, що доглядають, та адміністратора, який редагує правила строків, а також зручне читання й озвучування.",
        ],
        disclaimer:
          "Академічний прототип з вигаданими даними та вигаданими назвами EPS. Не є медичною чи юридичною порадою.",
      },
      ro: {
        region: "Columbia",
        summary:
          "Le arată pacienților și îngrijitorilor, printr-un semnal verde, galben sau roșu, dacă asigurătorul lor de sănătate se încadrează încă în termenul legal și îi ajută să redacteze reclamația.",
        audience: "Pacienți și îngrijitori din Columbia",
        problem:
          "În Columbia, un EPS (asigurător de sănătate) are un termen legal pentru a răspunde unei cereri de autorizare. Pacienții rareori cunosc acest termen, așa că răspunsurile întârziate rămân necontestate.",
        built: [
          "Înregistrați o recomandare medicală printr-o fotografie sau scriind-o manual.",
          "Un semafor pentru fiecare recomandare: verde la timp, galben aproape de termen, roșu întârziat.",
          "Când este întârziată, ajutor pentru pregătirea reclamației (PQRD) și a pasului următor.",
          "Vizualizări pentru pacienți, îngrijitori și un administrator care editează regulile termenelor, plus citire ușoară și citire cu voce tare.",
        ],
        disclaimer:
          "Prototip academic cu date fictive și nume fictive de EPS. Nu reprezintă sfat medical sau juridic.",
      },
      ru: {
        region: "Колумбия",
        summary:
          "Показывает пациентам и тем, кто за ними ухаживает, зелёным, жёлтым или красным сигналом, укладывается ли их медицинская страховая компания в установленный законом срок, и помогает составить жалобу.",
        audience: "Пациенты и лица, осуществляющие уход, в Колумбии",
        problem:
          "В Колумбии EPS (медицинская страховая компания) обязана ответить на запрос о разрешении в установленный законом срок. Пациенты редко знают об этом сроке, поэтому просроченные ответы остаются без возражений.",
        built: [
          "Регистрация медицинского направления по фото или вводом вручную.",
          "Светофор для каждого направления: зелёный — в срок, жёлтый — скоро срок, красный — просрочено.",
          "При просрочке — помощь в подготовке жалобы (PQRD) и следующего шага.",
          "Интерфейсы для пациентов, лиц, осуществляющих уход, и администратора, который редактирует правила сроков, а также режим простого чтения и озвучивание.",
        ],
        disclaimer:
          "Академический прототип с вымышленными данными и вымышленными названиями EPS. Не является медицинской или юридической консультацией.",
      },
      hr: {
        region: "Kolumbija",
        summary:
          "Pokazuje pacijentima i njegovateljima zelenim, žutim ili crvenim svjetlom je li njihov zdravstveni osiguravatelj još unutar zakonskog roka te pomaže napisati pritužbu.",
        audience: "Pacijenti i njegovatelji u Kolumbiji",
        problem:
          "U Kolumbiji EPS (zdravstveni osiguravatelj) ima zakonski rok za odgovor na zahtjev za odobrenje. Pacijenti rijetko znaju taj rok, pa se zakašnjeli odgovori ne osporavaju.",
        built: [
          "Evidentirajte medicinski nalog fotografijom ili ručnim unosom.",
          "Semafor za svaki nalog: zeleno u roku, žuto uskoro ističe, crveno kasni.",
          "Kada kasni, pomoć pri pripremi pritužbe (PQRD) i sljedećeg koraka.",
          "Prikazi za pacijente, njegovatelje i administratora koji uređuje pravila rokova, uz lako čitanje i čitanje naglas.",
        ],
        disclaimer:
          "Akademski prototip s izmišljenim podacima i izmišljenim nazivima EPS-ova. Nije medicinski ni pravni savjet.",
      },
      el: {
        region: "Κολομβία",
        summary:
          "Δείχνει σε ασθενείς και φροντιστές με πράσινο, κίτρινο ή κόκκινο φως αν ο ασφαλιστής υγείας τους βρίσκεται ακόμη εντός της νόμιμης προθεσμίας και βοηθά στη σύνταξη της καταγγελίας.",
        audience: "Ασθενείς και φροντιστές στην Κολομβία",
        problem:
          "Στην Κολομβία, ένας EPS (ασφαλιστής υγείας) έχει νόμιμη προθεσμία για να απαντήσει σε αίτημα έγκρισης. Οι ασθενείς σπάνια γνωρίζουν την προθεσμία, με αποτέλεσμα οι καθυστερημένες απαντήσεις να μένουν αδιαμφισβήτητες.",
        built: [
          "Καταχωρίστε μια ιατρική εντολή με φωτογραφία ή πληκτρολογώντας την.",
          "Ένας σηματοδότης για κάθε εντολή: πράσινο εντός προθεσμίας, κίτρινο λήγει σύντομα, κόκκινο καθυστερεί.",
          "Όταν καθυστερεί, βοήθεια για την προετοιμασία της καταγγελίας (PQRD) και του επόμενου βήματος.",
          "Προβολές για ασθενείς, φροντιστές και έναν διαχειριστή που επεξεργάζεται τους κανόνες προθεσμιών, καθώς και εύκολη ανάγνωση και ανάγνωση φωναχτά.",
        ],
        disclaimer:
          "Ακαδημαϊκό πρωτότυπο με φανταστικά δεδομένα και φανταστικά ονόματα EPS. Δεν αποτελεί ιατρική ή νομική συμβουλή.",
      },
      zh: {
        region: "哥伦比亚",
        summary:
          "用绿、黄、红三色信号灯向患者和护理人员展示其医疗保险机构是否仍在法定期限内，并在逾期时协助撰写投诉。",
        audience: "哥伦比亚的患者和护理人员",
        problem:
          "在哥伦比亚，医疗保险机构（EPS）对授权申请有法定的答复期限。患者往往不清楚这一期限，因此逾期答复无人追究。",
        built: [
          "通过拍照或手动输入登记医嘱。",
          "每份医嘱对应一个信号灯：绿色表示按时，黄色表示即将到期，红色表示已逾期。",
          "逾期时，协助准备投诉（PQRD）和下一步行动。",
          "提供面向患者、护理人员以及可编辑期限规则的管理员的视图，并支持易读模式和朗读功能。",
        ],
        disclaimer:
          "使用虚构数据和虚构 EPS 名称的学术原型。不构成医疗或法律建议。",
      },
      ja: {
        region: "コロンビア",
        summary:
          "医療保険（EPS）の認可回答が法定期間内かを緑・黄・赤の信号で患者や介護者に示し、遅延時の異議申し立て作成を支援します。",
        audience: "コロンビアの患者および介護者",
        problem:
          "コロンビアでは、医療保険会社（EPS）に認可申請へ回答すべき法定期限が定められています。しかし患者がその期限を知らないことが多く、回答遅延が放置されがちです。",
        built: [
          "写真または手入力で医師の指示書を登録。",
          "各指示書を信号で表示：緑は期限内、黄は期限間近、赤は期限超過。",
          "期限超過時には異議申し立て（PQRD）と次の対応手順の準備を支援。",
          "患者向け・介護者向け・期限ルールを編集する管理者向けの各ビューに加え、やさしい読み上げ機能と音声読み上げを搭載。",
        ],
        disclaimer:
          "架空のデータと架空のEPS名称を用いた学術プロトタイプです。医療上または法律上の助言ではありません。",
      },
      ko: {
        region: "콜롬비아",
        summary:
          "의료보험사(EPS)의 승인 회신이 법정 기한 내에 있는지 초록·주황·빨강 신호등으로 환자와 보호자에게 보여 주고, 지연 시 이의 제기서 작성을 도와줍니다.",
        audience: "콜롬비아의 환자 및 보호자",
        problem:
          "콜롬비아에서는 EPS(의료보험사)가 승인 요청에 답변해야 하는 법정 기한이 정해져 있습니다. 하지만 환자들이 그 기한을 잘 알지 못해 지연된 회신이 그대로 넘어가는 경우가 많습니다.",
        built: [
          "사진 촬영 또는 직접 입력으로 진료 의뢰서를 등록합니다.",
          "각 의뢰서마다 신호등을 표시합니다: 초록(기한 내), 주황(마감 임박), 빨강(기한 초과).",
          "기한이 초과된 경우 이의 제기서(PQRD) 작성과 다음 절차를 준비하도록 지원합니다.",
          "환자, 보호자 및 기한 규칙을 편집하는 관리자용 화면과 함께 쉬운 읽기 및 음성 읽어주기 기능을 제공합니다.",
        ],
        disclaimer:
          "가상 데이터와 가상 EPS 명칭을 사용한 학술 프로토타입입니다. 의료 또는 법률 자문이 아닙니다.",
      },
      ar: {
        region: "كولومبيا",
        summary:
          "يعرض للمرضى ومقدّمي الرعاية ما إذا كانت شركة التأمين الصحي (EPS) لا تزال ضمن المهلة القانونية عبر إشارة خضراء أو كهرمانية أو حمراء، ويساعد في كتابة الشكوى.",
        audience: "المرضى ومقدّمو الرعاية في كولومبيا",
        problem:
          "في كولومبيا، تُلزم شركة التأمين الصحي (EPS) بمهلة قانونية للرد على طلب التفويض الطبي. ونادرًا ما يعرف المرضى تلك المهلة، فتمر الردود المتأخرة دون اعتراض.",
        built: [
          "تسجيل الطلب الطبي بالتقاط صورة أو كتابته يدويًا.",
          "إشارة ضوئية لكل طلب: خضراء في الموعد، كهرمانية قريبة من الانتهاء، حمراء متأخرة.",
          "عند التأخير، مساعدة في إعداد الشكوى (PQRD) والخطوة التالية.",
          "واجهات للمرضى ومقدّمي الرعاية ولمسؤول يعدّل قواعد المهل، مع القراءة السهلة والقراءة الصوتية.",
        ],
        disclaimer:
          "نموذج أولي أكاديمي ببيانات افتراضية وأسماء شركات تأمين EPS افتراضية. ليس استشارة طبية أو قانونية.",
      },
      bn: {
        region: "কলম্বিয়া",
        summary:
          "রোগী ও যত্নদাতাদের দেখায় তাঁদের স্বাস্থ্য বিমাকারী এখনো আইনি সময়সীমার মধ্যে আছে কি না, সবুজ, হলুদ বা লাল বাতিতে, এবং অভিযোগ লিখতে সাহায্য করে।",
        audience: "কলম্বিয়ার রোগী ও যত্নদাতা",
        problem:
          "কলম্বিয়ায় অনুমোদনের অনুরোধের উত্তর দিতে একটি EPS-এর (স্বাস্থ্য বিমাকারী) আইনি সময়সীমা আছে। রোগীরা সেই সময়সীমা প্রায় জানেন না, তাই দেরিতে আসা উত্তরের কোনো প্রতিবাদ হয় না।",
        built: [
          "ছবি তুলে বা টাইপ করে একটি চিকিৎসা আদেশ নিবন্ধন করুন।",
          "প্রতিটি আদেশের জন্য একটি ট্রাফিক বাতি: সবুজ মানে সময়মতো, হলুদ মানে শিগগির শেষ, লাল মানে দেরি।",
          "দেরি হলে অভিযোগ (PQRD) তৈরি ও পরবর্তী ধাপে সাহায্য।",
          "রোগী, যত্নদাতা এবং সময়সীমার নিয়ম সম্পাদনা করা একজন অ্যাডমিনের জন্য ভিউ, সাথে সহজ পাঠ ও শুনে পড়ার সুবিধা।",
        ],
        disclaimer:
          "কাল্পনিক ডেটা ও কাল্পনিক EPS নামসহ একাডেমিক প্রোটোটাইপ। চিকিৎসা বা আইনি পরামর্শ নয়।",
      },
      nl: {
        region: "Colombia",
        summary:
          "Toont patiënten en mantelzorgers met een groen, oranje of rood licht of hun zorgverzekeraar nog binnen de wettelijke termijn zit en helpt bij het opstellen van de klacht.",
        audience: "Patiënten en mantelzorgers in Colombia",
        problem:
          "In Colombia heeft een EPS (zorgverzekeraar) een wettelijke termijn om op een machtigingsaanvraag te reageren. Patiënten kennen die termijn zelden, waardoor te late reacties onbetwist blijven.",
        built: [
          "Een medische verwijzing registreren via een foto of door deze handmatig in te voeren.",
          "Een stoplicht voor elke aanvraag: groen op tijd, oranje bijna verlopen, rood te laat.",
          "Bij een overschrijding hulp bij het opstellen van de klacht (PQRD) en de vervolgstap.",
          "Weergaven voor patiënten, mantelzorgers en een beheerder die termijnregels aanpast, plus eenvoudig lezen en voorlezen.",
        ],
        disclaimer:
          "Academisch prototype met fictieve gegevens en fictieve EPS-namen. Geen medisch of juridisch advies.",
      },
      hi: {
        region: "कोलंबिया",
        summary:
          "रोगियों और देखभाल करने वालों को हरे, पीले या लाल संकेत से दिखाता है कि क्या उनकी स्वास्थ्य बीमा कंपनी अभी भी अपनी कानूनी समयसीमा के भीतर है, और शिकायत लिखने में मदद करता है।",
        audience: "कोलंबिया में रोगी और देखभाल करने वाले",
        problem:
          "कोलंबिया में एक EPS (स्वास्थ्य बीमाकर्ता) के पास स्वीकृति अनुरोध का उत्तर देने की कानूनी समयसीमा होती है। रोगियों को यह समयसीमा कम ही पता होती है, इसलिए देरी से मिले जवाब बिना चुनौती रह जाते हैं।",
        built: [
          "फ़ोटो खींचकर या टाइप करके मेडिकल ऑर्डर दर्ज करें।",
          "प्रत्येक ऑर्डर के लिए ट्रैफ़िक लाइट: समय पर हरा, जल्द समाप्त होने वाला पीला, देरी पर लाल।",
          "देरी होने पर शिकायत (PQRD) और अगला कदम तैयार करने में सहायता।",
          "रोगियों, देखभाल करने वालों और समयसीमा नियम संपादित करने वाले एडमिन के लिए दृश्य, साथ में सरल पठन और बोलकर सुनाने की सुविधा।",
        ],
        disclaimer:
          "काल्पनिक डेटा और काल्पनिक EPS नामों के साथ शैक्षणिक प्रोटोटाइप। चिकित्सीय या कानूनी सलाह नहीं।",
      },
      hu: {
        region: "Kolumbia",
        summary:
          "Zöld, sárga vagy piros jelzéssel megmutatja a betegeknek és gondozóknak, hogy az egészségbiztosítójuk még a törvényes határidőn belül van-e, és segít megírni a panaszt.",
        audience:
          "Betegek és gondozók Kolumbiában",
        problem:
          "Kolumbiában az EPS-nek (egészségbiztosítónak) törvényes határideje van arra, hogy válaszoljon egy engedélykérelemre. A betegek ritkán ismerik ezt a határidőt, ezért a késedelmes válaszok vitatás nélkül maradnak.",
        built: [
          "Orvosi rendelés rögzítése fényképpel vagy begépeléssel.",
          "Közlekedési lámpa minden rendeléshez: zöld, ha időben van, sárga, ha hamarosan lejár, piros, ha késik.",
          "Késés esetén segítség a panasz (PQRD) és a következő lépés előkészítésében.",
          "Nézetek betegeknek, gondozóknak és egy adminisztrátornak, aki szerkeszti a határidőszabályokat, valamint könnyen olvasható és felolvasó mód.",
        ],
        disclaimer:
          "Akadémiai prototípus fiktív adatokkal és fiktív EPS-nevekkel. Nem orvosi vagy jogi tanács.",
      },
      ms: {
        region: "Colombia",
        summary:
          "Menunjukkan kepada pesakit dan penjaga sama ada syarikat insurans kesihatan mereka masih dalam tempoh had masa undang-undang, dengan lampu hijau, ambar atau merah, dan membantu menulis aduan.",
        audience: "Pesakit dan penjaga di Colombia",
        problem:
          "Di Colombia, EPS (syarikat insurans kesihatan) mempunyai had masa undang-undang untuk menjawab permohonan kebenaran. Pesakit jarang mengetahui had masa itu, jadi jawapan yang lewat tidak dicabar.",
        built: [
          "Daftarkan arahan perubatan melalui foto atau dengan menaipnya.",
          "Lampu isyarat untuk setiap arahan: hijau jika tepat masa, ambar jika hampir tamat, merah jika lewat.",
          "Apabila ia lewat, bantuan menyediakan aduan (PQRD) dan langkah seterusnya.",
          "Paparan untuk pesakit, penjaga dan pentadbir yang mengedit peraturan had masa, serta bacaan mudah dan bacaan lantang.",
        ],
        disclaimer:
          "Prototaip akademik dengan data rekaan dan nama EPS rekaan. Bukan nasihat perubatan atau undang-undang.",
      },
      fil: {
        region: "Colombia",
        summary:
          "Ipinapakita sa mga pasyente at tagapag-alaga kung nasa loob pa ng legal na palugit ang kanilang health insurer, na may berde, amber o pulang ilaw, at tumutulong sa pagsulat ng reklamo.",
        audience: "Mga pasyente at tagapag-alaga sa Colombia",
        problem:
          "Sa Colombia, may legal na palugit ang EPS (health insurer) para sagutin ang hiling na authorization. Bihirang alam ng mga pasyente ang palugit na iyon, kaya hindi nahahamon ang mga huling sagot.",
        built: [
          "Itala ang medical order sa pamamagitan ng larawan o pag-type.",
          "Traffic light para sa bawat order: berde kung nasa oras, amber kung malapit na, pula kung huli na.",
          "Kapag huli na, tulong sa paghahanda ng reklamo (PQRD) at sa susunod na hakbang.",
          "Mga view para sa mga pasyente, tagapag-alaga at admin na nag-e-edit ng mga patakaran sa palugit, kasama ang madaling pagbasa at read-aloud.",
        ],
        disclaimer:
          "Akademikong prototype na may kathang-isip na data at kathang-isip na pangalan ng EPS. Hindi medikal o legal na payo.",
      },
      hy: {
        region: "Կոլումբիա",
        summary:
          "Ցույց է տալիս հիվանդներին և խնամողներին՝ արդյոք նրանց առողջապահական ապահովագրողը դեռ օրինական ժամկետի մեջ է՝ կանաչ, դեղին կամ կարմիր լույսով, և օգնում է գրել բողոքը։",
        audience: "Հիվանդներ և խնամողներ Կոլումբիայում",
        problem:
          "Կոլումբիայում EPS-ը (առողջապահական ապահովագրողը) օրինական ժամկետ ունի՝ թույլտվության հարցմանը պատասխանելու համար։ Հիվանդները հազվադեպ են գիտեն այդ ժամկետը, ուստի ուշացած պատասխանները չեն վիճարկվում։",
        built: [
          "Գրանցեք բժշկական ուղեգիրը լուսանկարով կամ մուտքագրելով։",
          "Լուսակիր յուրաքանչյուր ուղեգրի համար՝ կանաչ՝ ժամանակին, դեղին՝ շուտով ժամկետը լրանում է, կարմիր՝ ուշացած։",
          "Ուշացման դեպքում՝ օգնություն բողոքի (PQRD) և հաջորդ քայլի պատրաստման հարցում։",
          "Տեսքեր հիվանդների, խնամողների և ադմինի համար, որը խմբագրում է ժամկետի կանոնները, գումարած հեշտ ընթերցում և ձայնով ընթերցում։",
        ],
        disclaimer:
          "Ակադեմիական նախատիպ՝ գեղարվեստական տվյալներով և հորինված EPS անուններով։ Բժշկական կամ իրավական խորհրդատվություն չէ։",
      },
    },
  },
  {
    slug: "ruta-del-tramite",
    image: "/images/showcase/ruta-del-tramite.png",
    gradient: ["#3B3F8F", "#5B61C9"],
    name: "Ruta del trámite",
    maker: "PyOne Dev",
    makerType: "team",
    category: "health",
    events: ["hackathon-nov-2026"],
    added: "2026-11-28",
    featured: 3,
    prototype: "academic",
    language: "es",
    url: "https://cell-ssm-use1-0005.us.portal.think4ever.com/project-8804a3dabc/5c0b2851ce/",
    tagline: "Guía accesible para ordenar los pasos de un trámite de salud detenido.",
    text: {
      en: {
        region: "Colombia",
        summary:
          "Guides people whose health procedure is stuck at their insurer: where it stands, the next step with its official source, and help writing the request. No account.",
        audience:
          "People in Colombia with a stalled health procedure, and their families",
        problem:
          "When an appointment, therapy, medicine or surgery approval stalls at the EPS, people do not know where it is stuck or what to ask for next.",
        built: [
          "A short set of questions, answered with options only, to find where the procedure stands.",
          "A route of steps, each with its official source and the date it was checked.",
          "Help filling in the form or writing the request, field by field, with placeholders for personal data.",
          "No account and nothing stored. Font size, contrast, easy reading and read-aloud controls on every page.",
        ],
        disclaimer:
          "Academic prototype. Not medical or legal advice, and not connected to any EPS.",
      },
      es: {
        region: "Colombia",
        summary:
          "Orienta a quienes tienen un trámite de salud detenido en su EPS: en qué punto está, el siguiente paso con su fuente oficial y ayuda para redactar la solicitud.",
        audience:
          "Personas en Colombia con un trámite de salud detenido, y sus familias",
        problem:
          "Cuando la aprobación de una cita, terapia, medicamento o cirugía se detiene en la EPS, las personas no saben dónde está el bloqueo ni qué pedir después.",
        built: [
          "Unas preguntas cortas, respondidas solo con opciones, para saber en qué punto está el trámite.",
          "Una ruta de pasos, cada uno con su fuente oficial y la fecha en que se verificó.",
          "Ayuda para llenar el formulario o redactar la solicitud, campo por campo, con marcadores para los datos personales.",
          "Sin cuenta y sin guardar nada. Controles de tamaño de letra, contraste, lectura fácil y lectura en voz alta en cada página.",
        ],
        disclaimer:
          "Prototipo académico. No es asesoría médica ni legal, y no está conectado con ninguna EPS.",
      },
      fr: {
        region: "Colombie",
        summary:
          "Accompagne les personnes dont une démarche de santé est bloquée auprès de leur assureur\u00A0: état d'avancement, étape suivante avec source officielle et aide à la rédaction.",
        audience:
          "Personnes en Colombie confrontées à une démarche de santé bloquée, et leurs familles",
        problem:
          "Lorsqu'une validation de rendez-vous, thérapie, médicament ou chirurgie reste bloquée à l'EPS, les personnes ignorent où se situe le blocage et quoi demander ensuite.",
        built: [
          "Une courte série de questions à choix multiples pour situer l'avancement de la démarche.",
          "Un parcours d'étapes, chacune accompagnée de sa source officielle et de sa date de vérification.",
          "Aide au remplissage du formulaire ou à la rédaction de la demande, champ par champ, avec repères pour les données personnelles.",
          "Sans compte ni stockage. Contrôles de taille de police, contraste, lecture facile et lecture vocale sur chaque page.",
        ],
        disclaimer:
          "Prototype académique. Ne constitue pas un avis médical ou juridique, et n'est relié à aucune EPS.",
      },
      de: {
        region: "Kolumbien",
        summary:
          "Begleitet Menschen, deren Gesundheitsverfahren bei der Versicherung feststeckt: Stand, nächster Schritt mit offizieller Quelle und Hilfe beim Formulieren des Antrags.",
        audience:
          "Menschen in Kolumbien mit einem blockierten Gesundheitsverfahren und ihre Familien",
        problem:
          "Wenn die Genehmigung eines Termins, einer Therapie, eines Medikaments oder einer Operation bei der EPS stecken bleibt, wissen Betroffene oft nicht, wo es hakt und was als Nächstes zu beantragen ist.",
        built: [
          "Eine kurze Reihe von Auswahlfragen, um den aktuellen Stand des Verfahrens zu bestimmen.",
          "Ein Schritt-für-Schritt-Pfad, jeweils mit offizieller Quelle und Prüfdatum.",
          "Ausfüllhilfe für das Formular oder den Antrag Textfeld für Textfeld mit Platzhaltern für persönliche Daten.",
          "Ohne Konto und ohne Datenspeicherung. Regler für Schriftgröße, Kontrast, leichte Sprache und Vorlesefunktion auf jeder Seite.",
        ],
        disclaimer:
          "Akademischer Prototyp. Keine medizinische oder rechtliche Beratung und mit keiner EPS verbunden.",
      },
      it: {
        region: "Colombia",
        summary:
          "Guida chi ha una pratica sanitaria bloccata presso la propria assicurazione: a che punto è, il passo successivo con fonte ufficiale e aiuto nella stesura della richiesta.",
        audience:
          "Persone in Colombia con una pratica sanitaria bloccata e le loro famiglie",
        problem:
          "Quando l'autorizzazione di una visita, una terapia, un farmaco o un intervento si blocca presso la EPS, le persone non sanno dove si è fermata né che cosa chiedere dopo.",
        built: [
          "Un breve insieme di domande, con sole risposte a scelta, per capire a che punto è la pratica.",
          "Un percorso di passaggi, ciascuno con la propria fonte ufficiale e la data di verifica.",
          "Aiuto nella compilazione del modulo o nella stesura della richiesta, campo per campo, con segnaposto per i dati personali.",
          "Nessun account e nulla viene archiviato. Controlli per dimensione del testo, contrasto, lettura facilitata e lettura ad alta voce in ogni pagina.",
        ],
        disclaimer:
          "Prototipo accademico. Non costituisce consulenza medica o legale e non è collegato ad alcuna EPS.",
      },
      id: {
        region:
          "Kolombia",
        summary:
          "Memandu orang yang prosedur kesehatannya tertahan di perusahaan asuransi: sudah sampai mana, langkah berikutnya beserta sumber resminya, dan bantuan menulis permohonan.",
        audience:
          "Orang di Kolombia dengan prosedur kesehatan yang tertahan, beserta keluarganya",
        problem:
          "Ketika persetujuan janji temu, terapi, obat, atau operasi tertahan di EPS, orang tidak tahu di mana prosesnya macet dan apa yang harus diminta selanjutnya.",
        built: [
          "Serangkaian pertanyaan singkat dengan jawaban pilihan saja untuk mengetahui posisi prosedur.",
          "Rute langkah-langkah, masing-masing dengan sumber resmi dan tanggal pemeriksaannya.",
          "Bantuan mengisi formulir atau menulis permohonan, kolom demi kolom, dengan placeholder untuk data pribadi.",
          "Tanpa akun dan tanpa penyimpanan data. Kontrol ukuran huruf, kontras, baca mudah, dan baca dengan suara di setiap halaman.",
        ],
        disclaimer:
          "Prototipe akademik. Bukan nasihat medis atau hukum, dan tidak terhubung dengan EPS mana pun.",
      },
      tr: {
        region:
          "Kolombiya",
        summary:
          "Sağlık işlemi sigortacısında takılan kişilere yol gösterir: işlemin nerede olduğu, resmi kaynağıyla bir sonraki adım ve talep yazımı için yardım. Hesap gerekmez.",
        audience:
          "Kolombiya'da sağlık işlemi takılmış kişiler ve aileleri",
        problem:
          "Bir randevu, tedavi, ilaç veya ameliyat onayı EPS'te takıldığında insanlar işlemin nerede tıkandığını ve bundan sonra ne isteyeceklerini bilmez.",
        built: [
          "İşlemin nerede olduğunu bulmak için yalnızca seçeneklerle yanıtlanan kısa bir soru dizisi.",
          "Her biri resmi kaynağı ve kontrol edildiği tarihle birlikte bir adım rotası.",
          "Formu doldurma veya talebi yazma konusunda, kişisel veriler için yer tutucularla alan alan yardım.",
          "Hesap yok ve hiçbir şey saklanmaz. Her sayfada yazı boyutu, kontrast, kolay okuma ve sesli okuma kontrolleri.",
        ],
        disclaimer:
          "Akademik prototip. Tıbbi veya hukuki tavsiye değildir ve hiçbir EPS'e bağlı değildir.",
      },
      vi: {
        region: "Colombia",
        summary:
          "Hướng dẫn những người có thủ tục y tế bị kẹt tại hãng bảo hiểm: hồ sơ đang ở đâu, bước tiếp theo kèm nguồn chính thức và hỗ trợ soạn đơn yêu cầu. Không cần tài khoản.",
        audience:
          "Người dân tại Colombia có thủ tục y tế bị đình trệ và gia đình của họ",
        problem:
          "Khi lịch hẹn, trị liệu, thuốc men hoặc phê duyệt phẫu thuật bị kẹt tại EPS, người dân không biết hồ sơ đang vướng ở đâu hay cần yêu cầu bước gì tiếp theo.",
        built: [
          "Chuỗi câu hỏi ngắn chỉ trả lời bằng lựa chọn có sẵn để xác định thủ tục đang ở giai đoạn nào.",
          "Lộ trình từng bước, mỗi bước đều kèm nguồn chính thức và ngày đã kiểm tra.",
          "Hỗ trợ điền biểu mẫu hoặc soạn đơn theo từng trường một, có sẵn phần giữ chỗ cho dữ liệu cá nhân.",
          "Không cần tài khoản và không lưu trữ thông tin nào. Mọi trang đều có nút điều chỉnh cỡ chữ, độ tương phản, chế độ dễ đọc và đọc thành tiếng.",
        ],
        disclaimer:
          "Nguyên mẫu học thuật. Không phải tư vấn y tế hay pháp lý và không liên kết với bất kỳ EPS nào.",
      },
      pt: {
        region: "Colômbia",
        summary:
          "Orienta quem tem um trâmite de saúde parado no plano: situação atual, próximo passo com fonte oficial e ajuda para redigir o pedido. Sem conta.",
        audience:
          "Pessoas na Colômbia com um trâmite de saúde parado e suas famílias",
        problem:
          "Quando a aprovação de uma consulta, terapia, medicamento ou cirurgia trava na EPS, as pessoas não sabem onde parou nem o que solicitar em seguida.",
        built: [
          "Um conjunto curto de perguntas respondidas apenas com opções para identificar o ponto do trâmite.",
          "Um roteiro de etapas, cada uma com sua fonte oficial e a data em que foi conferida.",
          "Ajuda para preencher o formulário ou redigir o pedido, campo a campo, com marcadores para dados pessoais.",
          "Sem conta e sem armazenamento. Controles de tamanho da fonte, contraste, leitura fácil e leitura em voz alta em cada página.",
        ],
        disclaimer:
          "Protótipo acadêmico. Não constitui orientação médica ou jurídica e não tem vínculo com nenhuma EPS.",
      },
      da: {
        region: "Colombia",
        summary:
          "Vejleder folk, hvis sundhedssag sidder fast hos forsikringen: hvor sagen står, næste skridt med officiel kilde samt hjælp til at skrive ansøgningen. Uden konto.",
        audience:
          "Personer i Colombia med en fastlåst sundhedssag og deres familier",
        problem:
          "Når godkendelsen af en aftale, terapi, medicin eller operation går i stå hos EPS'en, ved folk ikke, hvor den hænger, eller hvad de skal bede om næste gang.",
        built: [
          "Et kort sæt spørgsmål besvaret med valgmuligheder alene for at finde ud af, hvor sagen står.",
          "En trin-for-trin-rute, hvor hvert skridt har sin officielle kilde og datoen, den blev kontrolleret.",
          "Hjælp til at udfylde formularen eller skrive anmodningen felt for felt med pladsholdere til persondata.",
          "Ingen konto og intet gemmes. Indstillinger for skriftstørrelse, kontrast, letlæsning og oplæsning på hver side.",
        ],
        disclaimer:
          "Akademisk prototype. Ikke medicinsk eller juridisk rådgivning og ikke tilknyttet nogen EPS.",
      },
      sv: {
        region: "Colombia",
        summary:
          "Vägleder personer vars hälsoärende har fastnat hos försäkringsbolaget: var ärendet befinner sig, nästa steg med officiell källa och hjälp att skriva ansökan. Utan konto.",
        audience:
          "Personer i Colombia med ett avstannat hälsoärende och deras familjer",
        problem:
          "När godkännandet av ett läkarbesök, en terapi, medicin eller operation stannar upp hos EPS vet folk inte var det sitter fast eller vad de ska begära härnäst.",
        built: [
          "En kort serie frågor som besvaras enbart med svarsalternativ för att hitta var ärendet befinner sig.",
          "En rutt av steg, vart och ett med sin officiella källa och det datum då den kontrollerades.",
          "Hjälp att fylla i formuläret eller skriva begäran fält för fält med platshållare för personuppgifter.",
          "Inget konto och inget lagras. Reglage för textstorlek, kontrast, lättläst och uppläsning på varje sida.",
        ],
        disclaimer:
          "Akademisk prototyp. Inte medicinsk eller juridisk rådgivning och inte ansluten till någon EPS.",
      },
      fi: {
        region: "Kolumbia",
        summary:
          "Ohjaa henkilöitä, joiden terveysasia on juuttunut vakuutusyhtiöön: missä vaiheessa asia on, seuraava askel virallisine lähteineen sekä apua hakemuksen kirjoittamiseen. Ei tiliä.",
        audience:
          "Henkilöt Kolumbiassa, joiden terveysasia on pysähtynyt, ja heidän perheensä",
        problem:
          "Kun vastaanoton, terapian, lääkkeen tai leikkauksen hyväksyntä pysähtyy EPS:ssä, ihmiset eivät tiedä, missä kohtaa asia on jumissa tai mitä pyytää seuraavaksi.",
        built: [
          "Lyhyt valintakysymysten sarja, jolla selvitetään, missä vaiheessa käsittely on.",
          "Vaiheiden reitti, jossa jokaisella askeleella on virallinen lähde ja tarkistuspäivä.",
          "Apua lomakkeen täyttämiseen tai pyynnön kirjoittamiseen kenttä kerrallaan paikkamerkeillä henkilötiedoille.",
          "Ei tiliä eikä tietojen tallennusta. Tekstikoon, kontrastin, selkoluvun ja ääneenluvun säätimet jokaisella sivulla.",
        ],
        disclaimer:
          "Akateeminen prototyyppi. Ei lääketieteellistä tai oikeudellista neuvontaa eikä yhteyttä mihinkään EPS:ään.",
      },
      bg: {
        region: "Колумбия",
        summary:
          "Напътства хората, чиято здравна процедура е блокирала при застрахователя: на какъв етап е, следващата стъпка с официалния ѝ източник и помощ при писането на искането. Без акаунт.",
        audience:
          "Хора в Колумбия със спряла здравна процедура и техните семейства",
        problem:
          "Когато одобрение на преглед, терапия, лекарство или операция спре в EPS, хората не знаят къде е блокирало или какво да поискат по-нататък.",
        built: [
          "Кратка поредица от въпроси с избор на отговор за определяне на етапа на процедурата.",
          "Маршрут от стъпки, всяка със своя официален източник и датата на проверка.",
          "Помощ при попълване на формуляра или писане на искането поле по поле с примерни заместители за личните данни.",
          "Без акаунт и без съхранение на данни. Контроли за размер на шрифта, контраст, лесно четене и гласово четене на всяка страница.",
        ],
        disclaimer:
          "Академичен прототип. Не представлява медицински или правен съвет и не е свързан с никоя EPS.",
      },
      uk: {
        region: "Колумбія",
        summary:
          "Допомагає людям, чия медична процедура застрягла у страховика: де вона зараз, наступний крок з офіційним джерелом і допомога зі складанням запиту. Без акаунта.",
        audience:
          "Люди в Колумбії із завислою медичною процедурою та їхні родини",
        problem:
          "Коли погодження прийому, терапії, ліків чи операції зависає в EPS, люди не знають, де саме воно застрягло і що просити далі.",
        built: [
          "Короткий набір запитань лише з варіантами відповідей, щоб визначити, на якому етапі процедура.",
          "Маршрут кроків, кожен із офіційним джерелом і датою перевірки.",
          "Допомога із заповненням форми чи складанням запиту, поле за полем, із заповнювачами для особистих даних.",
          "Без акаунта й нічого не зберігається. Розмір шрифту, контраст, зручне читання й озвучування на кожній сторінці.",
        ],
        disclaimer:
          "Академічний прототип. Не є медичною чи юридичною порадою й не пов'язаний із жодним EPS.",
      },
      ro: {
        region: "Columbia",
        summary:
          "Îi ghidează pe cei a căror procedură de sănătate este blocată la asigurător: unde se află, pasul următor cu sursa lui oficială și ajutor la redactarea cererii. Fără cont.",
        audience: "Persoane din Columbia cu o procedură de sănătate blocată și familiile lor",
        problem:
          "Când aprobarea unei consultații, terapii, medicament sau intervenții chirurgicale se blochează la EPS, oamenii nu știu unde este blocată și ce să ceară în continuare.",
        built: [
          "Un set scurt de întrebări, cu răspunsuri doar din opțiuni, pentru a afla în ce stadiu se află procedura.",
          "Un traseu de pași, fiecare cu sursa lui oficială și data verificării.",
          "Ajutor la completarea formularului sau la redactarea cererii, câmp cu câmp, cu locuri rezervate pentru datele personale.",
          "Fără cont și fără nimic stocat. Controale pentru dimensiunea fontului, contrast, citire ușoară și citire cu voce tare pe fiecare pagină.",
        ],
        disclaimer:
          "Prototip academic. Nu reprezintă sfat medical sau juridic și nu este conectat la niciun EPS.",
      },
      ru: {
        region: "Колумбия",
        summary:
          "Помогает людям, чья медицинская процедура застряла в страховой компании: где она находится, какой следующий шаг с официальным источником и как написать запрос. Без аккаунта.",
        audience:
          "Люди в Колумбии с застрявшей медицинской процедурой и их семьи",
        problem:
          "Когда запись к врачу, терапия, лекарство или одобрение операции застревают в EPS, люди не знают, где именно, и о чём просить дальше.",
        built: [
          "Короткий набор вопросов с готовыми вариантами ответов, чтобы определить, на каком этапе процедура.",
          "Маршрут из шагов, у каждого — официальный источник и дата проверки.",
          "Помощь в заполнении формы или написании запроса по полям, с заполнителями для персональных данных.",
          "Без аккаунта и без хранения данных. Размер шрифта, контраст, простое чтение и озвучивание на каждой странице.",
        ],
        disclaimer:
          "Академический прототип. Не является медицинской или юридической консультацией и не связан ни с одной EPS.",
      },
      hr: {
        region: "Kolumbija",
        summary:
          "Vodi ljude čiji je zdravstveni postupak zapeo kod osiguravatelja: gdje se nalazi, sljedeći korak sa službenim izvorom i pomoć pri pisanju zahtjeva. Bez računa.",
        audience:
          "Ljudi u Kolumbiji sa zapelim zdravstvenim postupkom i njihove obitelji",
        problem:
          "Kada odobrenje termina, terapije, lijeka ili operacije zapne kod EPS-a, ljudi ne znaju gdje je zapelo ni što dalje tražiti.",
        built: [
          "Kratak skup pitanja, s odgovorima samo ponuđenim opcijama, kako bi se utvrdilo gdje je postupak.",
          "Put kroz korake, svaki sa službenim izvorom i datumom provjere.",
          "Pomoć pri popunjavanju obrasca ili pisanju zahtjeva, polje po polje, s rezerviranim mjestima za osobne podatke.",
          "Bez računa i bez pohrane podataka. Veličina fonta, kontrast, lako čitanje i čitanje naglas na svakoj stranici.",
        ],
        disclaimer:
          "Akademski prototip. Nije medicinski ni pravni savjet i nije povezan ni s jednim EPS-om.",
      },
      el: {
        region: "Κολομβία",
        summary:
          "Καθοδηγεί ανθρώπους των οποίων η ιατρική διαδικασία έχει κολλήσει στον ασφαλιστή τους: πού βρίσκεται, το επόμενο βήμα με την επίσημη πηγή του και βοήθεια στη σύνταξη του αιτήματος. Χωρίς λογαριασμό.",
        audience:
          "Άνθρωποι στην Κολομβία με μπλοκαρισμένη ιατρική διαδικασία και οι οικογένειές τους",
        problem:
          "Όταν η έγκριση ραντεβού, θεραπείας, φαρμάκου ή χειρουργείου κολλάει στον EPS, οι άνθρωποι δεν ξέρουν πού έχει κολλήσει ούτε τι να ζητήσουν στη συνέχεια.",
        built: [
          "Ένα σύντομο σύνολο ερωτήσεων, με απαντήσεις μόνο από επιλογές, για να βρεθεί σε ποιο σημείο είναι η διαδικασία.",
          "Μια διαδρομή βημάτων, καθένα με την επίσημη πηγή του και την ημερομηνία ελέγχου.",
          "Βοήθεια στη συμπλήρωση της φόρμας ή στη σύνταξη του αιτήματος, πεδίο προς πεδίο, με σημεία αναπλήρωσης για τα προσωπικά δεδομένα.",
          "Χωρίς λογαριασμό και χωρίς αποθήκευση δεδομένων. Έλεγχοι μεγέθους γραμματοσειράς, αντίθεσης, εύκολης ανάγνωσης και ανάγνωσης φωναχτά σε κάθε σελίδα.",
        ],
        disclaimer:
          "Ακαδημαϊκό πρωτότυπο. Δεν αποτελεί ιατρική ή νομική συμβουλή και δεν συνδέεται με κανέναν EPS.",
      },
      zh: {
        region: "哥伦比亚",
        summary:
          "为医疗手续卡在保险机构的人提供指引：当前进展到哪一步、附带官方来源的下一步，以及撰写申请的帮助。无需账户。",
        audience: "哥伦比亚医疗手续停滞的人及其家人",
        problem:
          "当预约、治疗、药品或手术的批准卡在 EPS 时，人们不知道卡在了哪里，也不知道下一步该要求什么。",
        built: [
          "一组简短的问题，只需选择选项作答，即可找出手续当前的进展。",
          "由多个步骤组成的路线，每一步都附有官方来源及核实日期。",
          "逐字段协助填写表格或撰写申请，个人信息以占位符代替。",
          "无需账户，不保存任何内容。每个页面都提供字号、对比度、易读模式和朗读控制。",
        ],
        disclaimer:
          "学术原型。不构成医疗或法律建议，也未与任何 EPS 连接。",
      },
      ja: {
        region: "コロンビア",
        summary:
          "医療保険での手続きが止まっている人を案内し、現在の進捗、公式情報源付きの次の手順、申請書の作成を支援します。アカウント登録不要。",
        audience:
          "コロンビアで医療手続きが滞っている本人およびその家族",
        problem:
          "診察、治療、処方薬、手術の承認がEPSで止まってしまった際、どこで停滞しているのか、次に何を請求すべきか分からない人が多くいます。",
        built: [
          "選択肢のみで答えられる短い質問セットにより、手続きの現在地を特定。",
          "各ステップに公式情報源と確認日を添えた手続きルートを表示。",
          "個人情報用のプレースホルダー付きで、フォーム入力や申請文作成を項目ごとに支援。",
          "アカウント不要かつデータ保存なし。全ページに文字サイズ、コントラスト、やさしい表示、音声読み上げ機能を搭載。",
        ],
        disclaimer:
          "学術プロトタイプです。医療上または法律上の助言ではなく、いずれのEPSとも提携していません。",
      },
      ko: {
        region: "콜롬비아",
        summary:
          "보험사에서 의료 절차가 멈춘 분들을 위해 현재 진행 단계, 공식 출처가 포함된 다음 절차 및 요청서 작성을 안내합니다. 회원가입이 필요 없습니다.",
        audience:
          "콜롬비아에서 의료 절차가 지연되고 있는 본인과 가족",
        problem:
          "진료, 치료, 약제 또는 수술 승인이 EPS에서 멈추면, 사람들은 어디에서 막혀 있는지와 다음에 무엇을 요청해야 하는지 알기 어렵습니다.",
        built: [
          "선택지만 골라 답하는 간단한 질문 세트로 절차가 현재 어느 단계에 있는지 파악합니다.",
          "각 단계마다 공식 출처와 확인 날짜가 표시된 안내 경로를 제공합니다.",
          "개인정보용 자리 표시자가 포함된 안내에 따라 항목별로 양식 작성이나 요청서 작성을 지원합니다.",
          "회원가입도, 저장되는 데이터도 없습니다. 모든 페이지에 글자 크기, 대비, 쉬운 읽기 및 음성 읽어주기 제어를 제공합니다.",
        ],
        disclaimer:
          "학술 프로토타입입니다. 의료 또는 법률 자문이 아니며 어떠한 EPS와도 연동되어 있지 않습니다.",
      },
      ar: {
        region: "كولومبيا",
        summary:
          "يرشد الأشخاص الذين تعثّر إجراؤهم الصحي لدى شركة التأمين: أين وصل الإجراء، والخطوة التالية مع مصدرها الرسمي، والمساعدة في كتابة الطلب. دون حساب.",
        audience: "الأشخاص في كولومبيا الذين تعثّر إجراؤهم الصحي وعائلاتهم",
        problem:
          "عندما تتوقف الموافقة على موعد أو علاج أو دواء أو جراحة لدى شركة التأمين الصحي (EPS)، لا يعرف الناس أين توقّف الطلب ولا ما الذي ينبغي طلبه تاليًا.",
        built: [
          "مجموعة قصيرة من الأسئلة يُجاب عنها بالاختيارات فقط لمعرفة موضع الإجراء.",
          "مسار من الخطوات، لكل منها مصدرها الرسمي وتاريخ التحقق منها.",
          "مساعدة في تعبئة النموذج أو كتابة الطلب حقلًا بحقل مع عناصر نائبة للبيانات الشخصية.",
          "دون حساب ودون تخزين أي بيانات، مع أدوات لحجم الخط والتباين والقراءة السهلة والقراءة الصوتية في كل صفحة.",
        ],
        disclaimer:
          "نموذج أولي أكاديمي. ليس استشارة طبية أو قانونية، ولا يرتبط بأي شركة تأمين صحي EPS.",
      },
      bn: {
        region: "কলম্বিয়া",
        summary:
          "যাঁদের স্বাস্থ্যসেবার প্রক্রিয়া বিমাকারীর কাছে আটকে আছে তাঁদের পথ দেখায়: এটি কোথায় আছে, সরকারি সূত্রসহ পরবর্তী ধাপ এবং অনুরোধ লিখতে সাহায্য। কোনো অ্যাকাউন্ট লাগে না।",
        audience:
          "কলম্বিয়ার যেসব মানুষের স্বাস্থ্যসেবার প্রক্রিয়া আটকে আছে, এবং তাঁদের পরিবার",
        problem:
          "অ্যাপয়েন্টমেন্ট, থেরাপি, ওষুধ বা অস্ত্রোপচারের অনুমোদন EPS-এ আটকে গেলে মানুষ জানেন না এটি কোথায় আটকেছে বা এরপর কী চাইতে হবে।",
        built: [
          "প্রক্রিয়াটি কোন অবস্থায় আছে তা খুঁজে বের করতে শুধু বিকল্প দিয়ে উত্তর দেওয়া কয়েকটি ছোট প্রশ্ন।",
          "ধাপের একটি পথ, প্রতিটিতে সরকারি সূত্র ও যাচাইয়ের তারিখ।",
          "ফর্ম পূরণ বা অনুরোধ লেখায় ঘর ধরে ধরে সাহায্য, ব্যক্তিগত তথ্যের জন্য প্লেসহোল্ডারসহ।",
          "কোনো অ্যাকাউন্ট নেই, কিছু সংরক্ষিত হয় না। প্রতিটি পেজে ফন্টের আকার, কনট্রাস্ট, সহজ পাঠ ও শুনে পড়ার নিয়ন্ত্রণ।",
        ],
        disclaimer:
          "একাডেমিক প্রোটোটাইপ। চিকিৎসা বা আইনি পরামর্শ নয়, এবং কোনো EPS-এর সাথে যুক্ত নয়।",
      },
      nl: {
        region: "Colombia",
        summary:
          "Begeleidt mensen wier zorgprocedure vastloopt bij de zorgverzekeraar: waar het staat, de volgende stap met officiële bron en hulp bij het opstellen van het verzoek. Zonder account.",
        audience:
          "Mensen in Colombia met een vastgelopen zorgprocedure en hun families",
        problem:
          "Wanneer de goedkeuring van een afspraak, therapie, medicijn of operatie vastloopt bij de EPS, weten mensen niet waar het hapert of wat ze als volgende moeten aanvragen.",
        built: [
          "Een korte reeks vragen, uitsluitend met meerkeuzeopties, om te bepalen waar de procedure vaststaat.",
          "Een stappenroute, elk met de officiële bron en de datum van controle.",
          "Hulp bij het invullen van het formulier of opstellen van het verzoek, veld voor veld, met tijdelijke aanduidingen voor persoonsgegevens.",
          "Geen account en niets opgeslagen. Instellingen voor lettergrootte, contrast, eenvoudig lezen en voorlezen op elke pagina.",
        ],
        disclaimer:
          "Academisch prototype. Geen medisch of juridisch advies, en niet verbonden aan een EPS.",
      },
      hi: {
        region: "कोलंबिया",
        summary:
          "जिन लोगों की स्वास्थ्य प्रक्रिया बीमाकर्ता के पास अटक गई है उनका मार्गदर्शन करता है: प्रक्रिया कहाँ रुकी है, आधिकारिक स्रोत सहित अगला कदम और अनुरोध लिखने में मदद। बिना किसी खाते के।",
        audience:
          "कोलंबिया में अटकी हुई स्वास्थ्य प्रक्रिया वाले लोग और उनके परिवार",
        problem:
          "जब अपॉइंटमेंट, थेरेपी, दवा या सर्जरी की स्वीकृति EPS में अटक जाती है, तो लोगों को पता नहीं होता कि प्रक्रिया कहाँ रुकी है या आगे क्या माँगना है।",
        built: [
          "प्रक्रिया किस चरण पर है यह जानने के लिए केवल विकल्पों वाले संक्षिप्त प्रश्न।",
          "कदमों का एक क्रमबद्ध मार्ग, प्रत्येक अपने आधिकारिक स्रोत और जाँच की तिथि के साथ।",
          "फ़ॉर्म भरने या अनुरोध लिखने में सहायता, फ़ील्ड-दर-फ़ील्ड, व्यक्तिगत डेटा के प्लेसहोल्डर सहित।",
          "न कोई खाता और न कुछ सहेजा जाता है। हर पेज पर फ़ॉन्ट आकार, कंट्रास्ट, सरल पठन और बोलकर सुनाने के नियंत्रण।",
        ],
        disclaimer:
          "शैक्षणिक प्रोटोटाइप। चिकित्सीय या कानूनी सलाह नहीं, और किसी भी EPS से संबद्ध नहीं।",
      },
      hu: {
        region: "Kolumbia",
        summary:
          "Útmutatást ad azoknak, akiknek az egészségügyi ügyintézése elakadt a biztosítójuknál: hol tart, mi a következő lépés a hivatalos forrásával, és segít megírni a kérelmet. Fiók nélkül.",
        audience:
          "Elakadt egészségügyi ügyintézéssel rendelkező emberek Kolumbiában, és a családjaik",
        problem:
          "Amikor egy időpont, terápia, gyógyszer vagy műtét jóváhagyása elakad az EPS-nél, az emberek nem tudják, hol akadt el, és mit kérjenek legközelebb.",
        built: [
          "Rövid kérdéssor, csak választási lehetőségekkel megválaszolva, hogy kiderüljön, hol tart az ügyintézés.",
          "Lépések útvonala, mindegyik a hivatalos forrásával és az ellenőrzés dátumával.",
          "Segítség az űrlap kitöltésében vagy a kérelem megírásában, mezőről mezőre, a személyes adatok helyőrzőivel.",
          "Fiók nélkül, semmi sem kerül tárolásra. Betűméret-, kontraszt-, könnyű olvasási és felolvasási vezérlők minden oldalon.",
        ],
        disclaimer:
          "Akadémiai prototípus. Nem orvosi vagy jogi tanács, és nem kapcsolódik egyetlen EPS-hez sem.",
      },
      ms: {
        region: "Colombia",
        summary:
          "Membimbing orang yang prosedur kesihatannya tersekat di syarikat insurans: di mana kedudukannya, langkah seterusnya beserta sumber rasminya, dan bantuan menulis permohonan. Tanpa akaun.",
        audience:
          "Orang di Colombia yang prosedur kesihatannya terbengkalai, dan keluarga mereka",
        problem:
          "Apabila kelulusan temu janji, terapi, ubat atau pembedahan tersekat di EPS, orang tidak tahu di mana ia tersangkut atau apa yang perlu diminta seterusnya.",
        built: [
          "Set soalan ringkas, dijawab dengan pilihan sahaja, untuk mengetahui kedudukan prosedur.",
          "Laluan langkah, masing-masing dengan sumber rasminya dan tarikh ia disemak.",
          "Bantuan mengisi borang atau menulis permohonan, medan demi medan, dengan pemegang tempat untuk data peribadi.",
          "Tanpa akaun dan tiada apa disimpan. Kawalan saiz fon, kontras, bacaan mudah dan bacaan lantang pada setiap halaman.",
        ],
        disclaimer:
          "Prototaip akademik. Bukan nasihat perubatan atau undang-undang, dan tidak disambungkan kepada mana-mana EPS.",
      },
      fil: {
        region: "Colombia",
        summary:
          "Gumagabay sa mga taong natigil ang health procedure sa insurer nila: kung nasaan na ito, ang susunod na hakbang kasama ang opisyal na pinagmulan, at tulong sa pagsulat ng hiling. Walang account.",
        audience:
          "Mga tao sa Colombia na natigil ang health procedure, at ang kanilang pamilya",
        problem:
          "Kapag natigil sa EPS ang approval ng appointment, therapy, gamot o operasyon, hindi alam ng mga tao kung saan ito natigil o ano ang hihilingin sa susunod.",
        built: [
          "Maikling hanay ng mga tanong, sinasagot lang sa pamamagitan ng mga opsyon, para malaman kung nasaan ang procedure.",
          "Isang ruta ng mga hakbang, bawat isa ay may opisyal na pinagmulan at petsa kung kailan ito nasuri.",
          "Tulong sa pagpuno ng form o pagsulat ng hiling, field por field, na may placeholder para sa personal na data.",
          "Walang account at walang iniimbak. May kontrol sa laki ng font, contrast, madaling pagbasa at read-aloud sa bawat page.",
        ],
        disclaimer:
          "Akademikong prototype. Hindi medikal o legal na payo, at hindi konektado sa anumang EPS.",
      },
      hy: {
        region: "Կոլումբիա",
        summary:
          "Առաջնորդում է մարդկանց, որոնց առողջապահական ընթացակարգը խրվել է ապահովագրողի մոտ. որտեղ է այն հասել, հաջորդ քայլը՝ պաշտոնական աղբյուրով, և օգնություն հարցումը գրելու համար։ Առանց հաշվի։",
        audience: "Կոլումբիայի բնակիչներ՝ կանգնած առողջապահական ընթացակարգով, և նրանց ընտանիքները",
        problem:
          "Երբ այցը, թերապիան, դեղը կամ վիրահատության հաստատումը կանգնում է EPS-ի մոտ, մարդիկ չգիտեն, թե որտեղ է այն խրվել կամ ինչ խնդրել հաջորդ քայլում։",
        built: [
          "Կարճ հարցաշար՝ միայն տարբերակներով պատասխաններով, ընթացակարգի վիճակը պարզելու համար։",
          "Քայլերի ճանապարհ, որտեղ յուրաքանչյուրն ունի իր պաշտոնական աղբյուրը և ստուգման ամսաթիվը։",
          "Օգնություն ձևը լրացնելու կամ հարցումը գրելու հարցում՝ դաշտ առ դաշտ, անձնական տվյալների տեղապահներով։",
          "Առանց հաշվի և ոչինչ չի պահվում։ Տառաչափի, կոնտրաստի, հեշտ ընթերցման և ձայնով ընթերցման կառավարում յուրաքանչյուր էջում։",
        ],
        disclaimer:
          "Ակադեմիական նախատիպ։ Բժշկական կամ իրավական խորհրդատվություն չէ և կապված չէ որևէ EPS-ի հետ։",
      },
    },
  },
  {
    slug: "luden",
    image: "/images/showcase/luden.png",
    gradient: ["#E8620A", "#FF9A4D"],
    name: "Luden",
    maker: "Luden",
    makerType: "team",
    category: "education",
    events: ["hackathon-nov-2026"],
    added: "2026-11-28",
    featured: 1,
    prototype: "academic",
    language: "es",
    url: "https://cell-ssm-use1-0005.us.portal.think4ever.com/project-8804a3dabc/a18d23b190/",
    tagline: "Convierte lo que viste en clase en una carrera que sí terminas.",
    text: {
      en: {
        region: "Latin America",
        summary:
          "Snap the whiteboard and get a four-level learning race. Its AI tutor gives hints, never the answer, and teachers can review what it generates.",
        audience: "Students, teachers and supervising adults",
        problem:
          "Students copy the whiteboard and then do not know where to start, ask AI for answers they forget by the exam, and pile up topics they never finish.",
        built: [
          "Upload a photo of the board or type the topic, and the tutor “Lu” builds four short levels: recognise, understand, apply, explain it.",
          "Hints instead of answers, no grades, and a limit of five open topics at a time.",
          "Review cards after three days, and a field-trip mode for museums and parks.",
          "Teachers can follow progress and edit AI-generated content. Students use anonymous aliases only.",
        ],
      },
      es: {
        region: "Latinoamérica",
        summary:
          "Fotografía el tablero y recibe una carrera de aprendizaje de cuatro niveles. Su tutor de IA da pistas, nunca la respuesta, y los docentes pueden revisar lo que genera.",
        audience: "Estudiantes, docentes y adultos que los acompañan",
        problem:
          "Los estudiantes copian el tablero y luego no saben por dónde empezar, le piden respuestas a la IA que olvidan antes del examen y acumulan temas que nunca terminan.",
        built: [
          "Se sube una foto del tablero o se escribe el tema, y el tutor «Lu» arma cuatro niveles cortos: reconoce, comprende, aplica y explícalo.",
          "Pistas en lugar de respuestas, sin notas y con un límite de cinco temas abiertos a la vez.",
          "Tarjetas de repaso a los tres días y un modo de salida de campo para museos y parques.",
          "Los docentes pueden seguir el progreso y editar el contenido generado por IA. Los estudiantes usan solo alias anónimos.",
        ],
      },
      fr: {
        region: "Amérique latine",
        summary:
          "Photographiez le tableau et lancez un parcours d'apprentissage en quatre niveaux. Le tuteur IA donne des indices, jamais la réponse, et les enseignants relisent le contenu.",
        audience: "Élèves, enseignants et adultes encadrants",
        problem:
          "Les élèves recopient le tableau sans savoir par où commencer, demandent à l'IA des réponses qu'ils oublient avant l'examen et accumulent des sujets jamais terminés.",
        built: [
          "Importez une photo du tableau ou saisissez le thème, et le tuteur «\u00A0Lu\u00A0» construit quatre niveaux courts\u00A0: reconnaître, comprendre, appliquer, expliquer.",
          "Des indices plutôt que des réponses, aucune note et une limite de cinq sujets ouverts simultanément.",
          "Fiches de révision au bout de trois jours et mode sortie scolaire pour musées et parcs.",
          "Les enseignants suivent les progrès et modifient le contenu généré par l'IA. Les élèves n'utilisent que des pseudonymes anonymes.",
        ],
      },
      de: {
        region: "Lateinamerika",
        summary:
          "Fotografieren Sie die Tafel und starten Sie ein Lernrennen in vier Stufen. Der KI-Tutor gibt Hinweise, nie die Lösung, und Lehrkräfte prüfen die Inhalte.",
        audience: "Schülerinnen und Schüler, Lehrkräfte und begleitende Erwachsene",
        problem:
          "Lernende schreiben die Tafel ab und wissen dann nicht, wo sie anfangen sollen, fragen eine KI nach Lösungen, die bis zur Prüfung vergessen sind, und häufen unfertige Themen an.",
        built: [
          "Tafelfoto hochladen oder Thema eingeben, und der Tutor „Lu“ erstellt vier kurze Stufen: erkennen, verstehen, anwenden, erklären.",
          "Hinweise statt fertiger Antworten, keine Noten und maximal fünf offene Themen gleichzeitig.",
          "Wiederholungskarten nach drei Tagen sowie ein Exkursionsmodus für Museen und Parks.",
          "Lehrkräfte verfolgen den Fortschritt und bearbeiten KI-generierte Inhalte. Lernende nutzen ausschließlich anonyme Pseudonyme.",
        ],
      },
      it: {
        region: "America Latina",
        summary:
          "Fotografi la lavagna e ottenga una gara di apprendimento a quattro livelli. Il tutor IA dà suggerimenti, mai la risposta, e gli insegnanti rivedono ciò che genera.",
        audience: "Studenti, insegnanti e adulti che supervisionano",
        problem:
          "Gli studenti copiano la lavagna e poi non sanno da dove cominciare, chiedono all'IA risposte che dimenticano prima dell'esame e accumulano argomenti che non finiscono mai.",
        built: [
          "Carichi la foto della lavagna o scriva l'argomento e il tutor «Lu» crea quattro brevi livelli: riconoscere, comprendere, applicare, spiegare.",
          "Suggerimenti invece di risposte, nessun voto e un limite di cinque argomenti aperti alla volta.",
          "Schede di ripasso dopo tre giorni e una modalità gita per musei e parchi.",
          "Gli insegnanti possono seguire i progressi e modificare i contenuti generati dall'IA. Gli studenti usano solo alias anonimi.",
        ],
      },
      id: {
        region:
          "Amerika Latin",
        summary:
          "Foto papan tulis dan dapatkan perlombaan belajar empat tingkat. Tutor AI-nya memberi petunjuk, bukan jawaban, dan guru dapat meninjau apa yang dihasilkannya.",
        audience:
          "Siswa, guru, dan orang dewasa pendamping",
        problem:
          "Siswa menyalin papan tulis lalu bingung harus mulai dari mana, meminta jawaban dari AI yang terlupakan saat ujian, dan menumpuk topik yang tidak pernah selesai.",
        built: [
          "Unggah foto papan atau ketik topiknya, lalu tutor “Lu” menyusun empat tingkat singkat: mengenali, memahami, menerapkan, menjelaskan.",
          "Petunjuk, bukan jawaban; tanpa nilai; dan batas lima topik terbuka sekaligus.",
          "Kartu ulasan setelah tiga hari, dan mode karyawisata untuk museum dan taman.",
          "Guru dapat memantau kemajuan dan menyunting konten buatan AI. Siswa hanya memakai alias anonim.",
        ],
      },
      tr: {
        region:
          "Latin Amerika",
        summary:
          "Tahtanın fotoğrafını çekin ve dört seviyeli bir öğrenme yarışı alın. Yapay zekâ öğretmeni ipucu verir, cevabı vermez; öğretmenler ürettiklerini gözden geçirebilir.",
        audience:
          "Öğrenciler, öğretmenler ve gözetmen yetişkinler",
        problem:
          "Öğrenciler tahtayı kopyalar ve sonra nereden başlayacaklarını bilemez, yapay zekâdan sınavda unuttukları cevaplar ister ve hiç bitirmedikleri konular biriktirir.",
        built: [
          "Tahtanın fotoğrafını yükleyin veya konuyu yazın; “Lu” öğretmeni dört kısa seviye oluşturur: tanıma, anlama, uygulama, anlatma.",
          "Cevap yerine ipuçları, not yok ve aynı anda en fazla beş açık konu sınırı.",
          "Üç gün sonra tekrar kartları ve müzeler ile parklar için bir gezi modu.",
          "Öğretmenler ilerlemeyi takip edebilir ve yapay zekâ üretimi içeriği düzenleyebilir. Öğrenciler yalnızca anonim takma adlar kullanır.",
        ],
      },
      vi: {
        region: "Châu Mỹ Latinh",
        summary:
          "Chụp ảnh bảng lớp học và nhận ngay chặng đua học tập bốn cấp độ. Gia sư AI đưa ra gợi ý chứ không giải sẵn đáp án, còn giáo viên có thể rà soát nội dung AI tạo ra.",
        audience: "Học sinh, giáo viên và người lớn giám sát",
        problem:
          "Học sinh chép bài trên bảng rồi không biết bắt đầu ôn từ đâu, hỏi AI lấy đáp án rồi quên sạch khi thi, và dồn đống nhiều chủ đề học dở dang.",
        built: [
          "Tải ảnh chụp bảng hoặc nhập chủ đề, gia sư “Lu” sẽ tạo bốn cấp độ ngắn: nhận biết, thấu hiểu, vận dụng, giải thích lại.",
          "Đưa gợi ý thay vì đáp án, không chấm điểm và giới hạn tối đa năm chủ đề đang mở cùng lúc.",
          "Thẻ ôn tập sau ba ngày cùng chế độ tham quan thực địa cho bảo tàng và công viên.",
          "Giáo viên có thể theo dõi tiến độ và chỉnh sửa nội dung do AI tạo. Học sinh chỉ sử dụng biệt danh ẩn danh.",
        ],
      },
      pt: {
        region: "América Latina",
        summary:
          "Fotografe o quadro e receba uma corrida de aprendizado em quatro níveis. Seu tutor de IA dá dicas, nunca a resposta, e professores revisam o conteúdo.",
        audience: "Estudantes, professores e adultos responsáveis",
        problem:
          "Os alunos copiam a lousa e depois não sabem por onde começar, pedem respostas à IA que esquecem na prova e acumulam temas nunca concluídos.",
        built: [
          "Envie uma foto da lousa ou digite o tema e o tutor “Lu” cria quatro níveis curtos: reconhecer, compreender, aplicar e explicar.",
          "Dicas em vez de respostas prontas, sem notas e limite de cinco tópicos abertos por vez.",
          "Cartões de revisão após três dias e modo excursão para museus e parques.",
          "Professores acompanham o progresso e editam conteúdos gerados pela IA. Os alunos usam apenas apelidos anônimos.",
        ],
      },
      da: {
        region: "Latinamerika",
        summary:
          "Tag et billede af tavlen og få et læringsløb i fire niveauer. Dens AI-tutor giver ledetråde, aldrig svaret, og lærere kan gennemgå det, den genererer.",
        audience: "Elever, lærere og tilsynsførende voksne",
        problem:
          "Elever skriver tavlen af og ved derefter ikke, hvor de skal starte, beder AI om svar, som de glemmer til eksamen, og ophober emner, de aldrig gør færdige.",
        built: [
          "Upload et foto af tavlen eller skriv emnet, så bygger tutoren “Lu” fire korte niveauer: genkend, forstå, anvend, forklar.",
          "Ledetråde i stedet for svar, ingen karakterer og en grænse på fem åbne emner ad gangen.",
          "Repetitionskort efter tre dage samt en ekskursionstilstand til museer og parker.",
          "Lærere kan følge fremskridt og redigere AI-genereret indhold. Elever bruger kun anonyme aliasser.",
        ],
      },
      sv: {
        region: "Latinamerika",
        summary:
          "Fota tavlan och få ett läranderace i fyra nivåer. Dess AI-handledare ger ledtrådar, aldrig svaret, och lärare kan granska det som genereras.",
        audience: "Elever, lärare och ansvariga vuxna",
        problem:
          "Elever skriver av tavlan och vet sedan inte var de ska börja, frågar AI om svar de glömmer till provet och samlar på sig ämnen de aldrig avslutar.",
        built: [
          "Ladda upp ett foto på tavlan eller skriv ämnet så bygger handledaren “Lu” fyra korta nivåer: känn igen, förstå, tillämpa, förklara.",
          "Ledtrådar i stället för svar, inga betyg och en gräns på fem öppna ämnen åt gången.",
          "Repetitionskort efter tre dagar samt ett utflyktsläge för museer och parker.",
          "Lärare kan följa framsteg och redigera AI-genererat innehåll. Elever använder enbart anonyma alias.",
        ],
      },
      fi: {
        region: "Latinalainen Amerikka",
        summary:
          "Ota kuva taulusta ja saa nelitasoinen oppimiskisa. Tekoälytuutori antaa vihjeitä muttei koskaan valmista vastausta, ja opettajat voivat tarkastaa sisällön.",
        audience: "Oppilaat, opettajat ja valvovat aikuiset",
        problem:
          "Oppilaat kopioivat taulun eivätkä tiedä mistä aloittaa, kysyvät tekoälyltä vastauksia jotka unohtuvat ennen koetta ja kasaavat aiheita joita eivät koskaan vie loppuun.",
        built: [
          "Lataa kuva taulusta tai kirjoita aihe, ja tuutori ”Lu” rakentaa neljä lyhyttä tasoa: tunnista, ymmärrä, sovella, selitä.",
          "Vihjeitä vastausten sijaan, ei arvosanoja ja enintään viisi avointa aihetta kerrallaan.",
          "Kertauskortit kolmen päivän kuluttua sekä retkitila museoihin ja puistoihin.",
          "Opettajat voivat seurata edistymistä ja muokata tekoälyn tuottamaa sisältöä. Oppilaat käyttävät vain nimettömiä nimimerkkejä.",
        ],
      },
      bg: {
        region: "Латинска Америка",
        summary:
          "Снимайте бялата дъска и получете учебно състезание в четири нива. Неговият ИИ наставник дава насоки, никога готовия отговор, а учителите могат да преглеждат генерираното съдържание.",
        audience: "Ученици, учители и придружаващи възрастни",
        problem:
          "Учениците преписват от дъската и после не знаят откъде да започнат, искат от ИИ отговори, които забравят до изпита, и трупат незавършени теми.",
        built: [
          "Качете снимка на дъската или въведете темата, а наставникът „Lu“ изгражда четири кратки нива: разпознай, разбери, приложи, обясни.",
          "Подсказки вместо отговори, без оценки и с лимит от пет отворени теми едновременно.",
          "Карти за преговор след три дни и режим за посещения на музеи и паркове.",
          "Учителите следят напредъка и редактират генерираното от ИИ съдържание. Учениците използват само анонимни псевдоними.",
        ],
      },
      uk: {
        region: "Латинська Америка",
        summary:
          "Сфотографуйте дошку й отримайте навчальні перегони з чотирьох рівнів. Його ШІ-репетитор дає підказки, а не відповідь, і вчителі можуть переглядати згенероване.",
        audience: "Учні, вчителі та дорослі, що за ними наглядають",
        problem:
          "Учні списують із дошки, а потім не знають, з чого почати, просять у ШІ відповіді, які забувають до іспиту, і накопичують теми, яких так і не завершують.",
        built: [
          "Завантажте фото дошки або введіть тему, і репетитор «Лу» складе чотири короткі рівні: впізнай, зрозумій, застосуй, поясни.",
          "Підказки замість відповідей, жодних оцінок і ліміт у п'ять відкритих тем одночасно.",
          "Картки для повторення через три дні та режим екскурсії для музеїв і парків.",
          "Вчителі можуть стежити за прогресом і редагувати контент, згенерований ШІ. Учні користуються лише анонімними псевдонімами.",
        ],
      },
      ro: {
        region: "America Latină",
        summary:
          "Fotografiați tabla și primiți o cursă de învățare în patru niveluri. Tutorele AI oferă indicii, niciodată răspunsul, iar profesorii pot revizui ce generează.",
        audience: "Elevi, profesori și adulți care îi supraveghează",
        problem:
          "Elevii copiază de pe tablă și apoi nu știu de unde să înceapă, cer răspunsuri de la AI pe care le uită până la examen și adună subiecte pe care nu le termină niciodată.",
        built: [
          "Încărcați o fotografie a tablei sau scrieți subiectul, iar tutorele „Lu” construiește patru niveluri scurte: recunoaște, înțelege, aplică, explică.",
          "Indicii în loc de răspunsuri, fără note și o limită de cinci subiecte deschise simultan.",
          "Fișe de recapitulare după trei zile și un mod pentru excursii, la muzee și în parcuri.",
          "Profesorii pot urmări progresul și pot edita conținutul generat de AI. Elevii folosesc numai pseudonime anonime.",
        ],
      },
      ru: {
        region: "Латинская Америка",
        summary:
          "Сфотографируйте доску и получите четырёхуровневую учебную гонку. ИИ-репетитор даёт подсказки, но не ответы, а учителя могут проверять то, что он создаёт.",
        audience: "Ученики, учителя и контролирующие взрослые",
        problem:
          "Ученики переписывают с доски и не знают, с чего начать, просят у ИИ ответы, которые забывают к экзамену, и копят темы, которые так и не заканчивают.",
        built: [
          "Загрузите фото доски или введите тему, и репетитор «Lu» построит четыре коротких уровня: узнать, понять, применить, объяснить.",
          "Подсказки вместо ответов, без оценок и с лимитом в пять открытых тем одновременно.",
          "Карточки для повторения через три дня и режим экскурсии для музеев и парков.",
          "Учителя могут следить за прогрессом и редактировать контент, созданный ИИ. Ученики используют только анонимные псевдонимы.",
        ],
      },
      hr: {
        region: "Latinska Amerika",
        summary:
          "Fotografirajte ploču i dobijte utrku učenja u četiri razine. AI tutor daje savjete, nikad odgovor, a nastavnici mogu pregledati što generira.",
        audience: "Učenici, nastavnici i odrasli koji nadziru",
        problem:
          "Učenici prepisuju ploču pa ne znaju odakle početi, od AI-ja traže odgovore koje zaborave do ispita i gomilaju teme koje nikad ne završe.",
        built: [
          "Učitajte fotografiju ploče ili upišite temu, a tutor „Lu” gradi četiri kratke razine: prepoznaj, razumij, primijeni, objasni.",
          "Savjeti umjesto odgovora, bez ocjena i uz ograničenje od pet otvorenih tema istodobno.",
          "Kartice za ponavljanje nakon tri dana i način rada za izlete u muzeje i parkove.",
          "Nastavnici mogu pratiti napredak i uređivati sadržaj koji generira AI. Učenici koriste samo anonimne nadimke.",
        ],
      },
      el: {
        region: "Λατινική Αμερική",
        summary:
          "Φωτογραφίστε τον πίνακα και λάβετε έναν αγώνα μάθησης τεσσάρων επιπέδων. Ο AI εκπαιδευτής του δίνει υποδείξεις, ποτέ την απάντηση, και οι εκπαιδευτικοί μπορούν να ελέγχουν όσα παράγει.",
        audience: "Μαθητές, εκπαιδευτικοί και επιβλέποντες ενήλικες",
        problem:
          "Οι μαθητές αντιγράφουν τον πίνακα και μετά δεν ξέρουν από πού να ξεκινήσουν, ζητούν από το AI απαντήσεις που ξεχνούν μέχρι τις εξετάσεις και συσσωρεύουν θέματα που δεν ολοκληρώνουν ποτέ.",
        built: [
          "Ανεβάστε φωτογραφία του πίνακα ή πληκτρολογήστε το θέμα και ο εκπαιδευτής «Lu» χτίζει τέσσερα σύντομα επίπεδα: αναγνώριση, κατανόηση, εφαρμογή, εξήγηση.",
          "Υποδείξεις αντί για απαντήσεις, χωρίς βαθμούς και με όριο πέντε ανοιχτών θεμάτων τη φορά.",
          "Κάρτες επανάληψης μετά από τρεις ημέρες και λειτουργία εκδρομής για μουσεία και πάρκα.",
          "Οι εκπαιδευτικοί μπορούν να παρακολουθούν την πρόοδο και να επεξεργάζονται το περιεχόμενο που παράγεται από AI. Οι μαθητές χρησιμοποιούν μόνο ανώνυμα ψευδώνυμα.",
        ],
      },
      zh: {
        region: "拉丁美洲",
        summary:
          "拍下白板，即可获得一场四级学习竞赛。其 AI 导师只给提示，不给答案，教师还可以审阅其生成的内容。",
        audience: "学生、教师和监督成人",
        problem:
          "学生抄下白板内容后不知从何入手，向 AI 索要答案却在考试时忘记，还积压了大量永远学不完的主题。",
        built: [
          "上传白板照片或输入主题，导师“Lu”会构建四个简短的级别：认识、理解、应用、讲解。",
          "只给提示不给答案，没有分数，且同时最多只能有五个进行中的主题。",
          "三天后推送复习卡片，并提供适用于博物馆和公园的实地考察模式。",
          "教师可以跟踪进度并编辑 AI 生成的内容。学生仅使用匿名别名。",
        ],
      },
      ja: {
        region: "ラテンアメリカ",
        summary:
          "黒板やホワイトボードを撮影すると4段階の学習レースが生成されます。AIチューターは答えではなくヒントを出し、教員は生成内容をレビューできます。",
        audience: "学生、教員および指導する保護者",
        problem:
          "学生は板書を写してもどこから復習を始めればよいか分からず、AIに答えを聞いて試験までに忘れ、未完了の単元を溜め込んでしまいます。",
        built: [
          "板書の写真をアップロードするかトピックを入力すると、チューター「Lu」が「認識・理解・応用・説明」の4つの短いステップを作成。",
          "答えではなくヒントを提示し、成績評価なし、同時に開けるトピック数は5件まで。",
          "3日後の復習カードと、博物館や公園向けのフィールドトリップモードを搭載。",
          "教員は進捗を確認しAI生成コンテンツを編集可能。学生は匿名エイリアスのみを使用。",
        ],
      },
      ko: {
        region: "라틴 아메리카",
        summary:
          "칠판을 촬영하면 4단계 학습 레이스가 생성됩니다. AI 튜터는 정답 대신 힌트를 제공하며, 교사는 생성된 내용을 검토할 수 있습니다.",
        audience: "학생, 교사 및 지도 성인",
        problem:
          "학생들은 판서를 베껴 적고도 어디서부터 시작해야 할지 막막해하며, AI에게 정답만 물어 시험 때까지 잊어버리고 끝내지 못한 주제만 쌓아 두곤 합니다.",
        built: [
          "칠판 사진을 업로드하거나 주제를 입력하면 튜터 \"Lu\"가 인식·이해·응용·설명의 4가지 짧은 단계를 구성합니다.",
          "정답 대신 힌트를 제공하고 성적을 매기지 않으며, 동시에 열 수 있는 주제를 5개로 제한합니다.",
          "3일 뒤 복습 카드와 박물관·공원용 현장 학습 모드를 지원합니다.",
          "교사는 학습 진행 상황을 확인하고 AI가 생성한 콘텐츠를 편집할 수 있으며, 학생은 익명 별칭만 사용합니다.",
        ],
      },
      ar: {
        region: "أمريكا اللاتينية",
        summary:
          "صوّر السبورة واحصل على سباق تعلّم من أربع مراحل. يقدّم معلّم الذكاء الاصطناعي تلميحات لا الإجابة، ويمكن للمعلمين مراجعة ما يولّده.",
        audience: "الطلاب والمعلمون والراشدون المشرفون",
        problem:
          "ينسخ الطلاب ما على السبورة ثم لا يعرفون من أين يبدؤون، ويسألون الذكاء الاصطناعي عن إجابات ينسونها قبل الامتحان، ويراكمون مواضيع لا يُنهونها أبدًا.",
        built: [
          "ارفع صورة للسبورة أو اكتب الموضوع، فيبني المعلّم «Lu» أربع مراحل قصيرة: تعرّف، افهم، طبّق، اشرحها.",
          "تلميحات بدلًا من الإجابات، دون درجات، وبحد أقصى خمسة مواضيع مفتوحة في الوقت نفسه.",
          "بطاقات مراجعة بعد ثلاثة أيام، ووضع للرحلات الميدانية إلى المتاحف والحدائق.",
          "يستطيع المعلمون متابعة التقدم وتعديل المحتوى المولّد بالذكاء الاصطناعي، ولا يستخدم الطلاب سوى أسماء مستعارة مجهولة.",
        ],
      },
      bn: {
        region: "ল্যাটিন আমেরিকা",
        summary:
          "হোয়াইটবোর্ডের ছবি তুলুন আর পান চার স্তরের একটি শেখার দৌড়। এর AI টিউটর ইঙ্গিত দেয়, কখনো উত্তর নয়, আর শিক্ষকরা এর তৈরি করা বিষয়বস্তু রিভিউ করতে পারেন।",
        audience: "শিক্ষার্থী, শিক্ষক ও তত্ত্বাবধায়ক প্রাপ্তবয়স্করা",
        problem:
          "শিক্ষার্থীরা হোয়াইটবোর্ড থেকে টুকে নেয়, তারপর কোথা থেকে শুরু করবে বুঝতে পারে না; AI-র কাছে এমন উত্তর চায় যা পরীক্ষার আগেই ভুলে যায়; আর শেষ না করা বিষয়ের স্তূপ জমে।",
        built: [
          "বোর্ডের ছবি আপলোড করুন বা বিষয়টি টাইপ করুন, আর টিউটর “Lu” চারটি ছোট স্তর বানায়: চেনা, বোঝা, প্রয়োগ করা, ব্যাখ্যা করা।",
          "উত্তরের বদলে ইঙ্গিত, কোনো গ্রেড নেই, আর একসাথে সর্বোচ্চ পাঁচটি খোলা বিষয়ের সীমা।",
          "তিন দিন পর রিভিউ কার্ড, এবং জাদুঘর ও পার্কের জন্য ফিল্ড-ট্রিপ মোড।",
          "শিক্ষকরা অগ্রগতি অনুসরণ করতে এবং AI-র তৈরি বিষয়বস্তু সম্পাদনা করতে পারেন। শিক্ষার্থীরা শুধু বেনামি ছদ্মনাম ব্যবহার করে।",
        ],
      },
      nl: {
        region: "Latijns-Amerika",
        summary:
          "Maak een foto van het schoolbord en krijg een leerrace in vier niveaus. De AI-tutor geeft hints, nooit het antwoord, en docenten kunnen bekijken wat er wordt gegenereerd.",
        audience: "Leerlingen, docenten en begeleidende volwassenen",
        problem:
          "Leerlingen nemen het schoolbord over en weten niet waar te beginnen, vragen AI om antwoorden die ze voor het proefwerk weer vergeten en stapelen onafgemaakte onderwerpen op.",
        built: [
          "Upload een foto van het bord of typ het onderwerp, en tutor “Lu” bouwt vier korte niveaus: herkennen, begrijpen, toepassen, uitleggen.",
          "Hints in plaats van antwoorden, geen cijfers en een limiet van vijf open onderwerpen tegelijk.",
          "Herhalingskaarten na drie dagen en een excursie-modus voor musea en parken.",
          "Docenten kunnen de voortgang volgen en AI-gegeneerde inhoud bewerken. Leerlingen gebruiken alleen anonieme aliassen.",
        ],
      },
      hi: {
        region: "लैटिन अमेरिका",
        summary:
          "व्हाइटबोर्ड की फ़ोटो खींचें और चार-स्तरीय लर्निंग रेस पाएँ। इसका AI ट्यूटर संकेत देता है, कभी सीधा उत्तर नहीं, और शिक्षक उसकी सामग्री की समीक्षा कर सकते हैं।",
        audience: "छात्र, शिक्षक और निगरानी करने वाले अभिभावक",
        problem:
          "छात्र व्हाइटबोर्ड से उतार तो लेते हैं पर समझ नहीं पाते कि शुरुआत कहाँ से करें, AI से ऐसे उत्तर माँगते हैं जिन्हें परीक्षा तक भूल जाते हैं और अधूरे विषयों का ढेर लगा लेते हैं।",
        built: [
          "बोर्ड की फ़ोटो अपलोड करें या विषय टाइप करें, और ट्यूटर “Lu” चार संक्षिप्त स्तर बनाता है: पहचानें, समझें, लागू करें, समझाएँ।",
          "उत्तर के बजाय संकेत, कोई ग्रेड नहीं, और एक समय में अधिकतम पाँच खुले विषयों की सीमा।",
          "तीन दिन बाद रिव्यू कार्ड्स, और संग्रहालयों व पार्कों के लिए फ़ील्ड-ट्रिप मोड।",
          "शिक्षक प्रगति देख सकते हैं और AI-जनित सामग्री संपादित कर सकते हैं। छात्र केवल गुमनाम उपनाम उपयोग करते हैं।",
        ],
      },
      hu: {
        region: "Latin-Amerika",
        summary:
          "Fényképezze le a táblát, és kapjon egy négyszintes tanulási versenyt. Az AI-tutora tippeket ad, soha nem a választ, a tanárok pedig áttekinthetik, amit generál.",
        audience:
          "Diákok, tanárok és felügyelő felnőttek",
        problem:
          "A diákok lemásolják a táblát, aztán nem tudják, hol kezdjék, olyan válaszokat kérnek az AI-tól, amelyeket a vizsgáig elfelejtenek, és olyan témákat halmoznak fel, amelyeket soha nem fejeznek be.",
        built: [
          "Töltsön fel egy fényképet a tábláról, vagy írja be a témát, és a „Lu” tutor négy rövid szintet épít: felismerni, megérteni, alkalmazni, elmagyarázni.",
          "Tippek válaszok helyett, osztályzatok nélkül, és egyszerre legfeljebb öt nyitott téma.",
          "Ismétlőkártyák három nap után, és kirándulás mód múzeumokhoz és parkokhoz.",
          "A tanárok követhetik a haladást, és szerkeszthetik az AI által generált tartalmat. A diákok csak névtelen álneveket használnak.",
        ],
      },
      ms: {
        region: "Amerika Latin",
        summary:
          "Ambil gambar papan putih dan dapatkan perlumbaan pembelajaran empat peringkat. Tutor AI-nya memberi petunjuk, bukan jawapan, dan guru boleh menyemak apa yang dijananya.",
        audience: "Pelajar, guru dan orang dewasa penyelia",
        problem:
          "Pelajar menyalin papan putih kemudian tidak tahu hendak bermula dari mana, meminta jawapan daripada AI yang dilupakan menjelang peperiksaan, dan menimbun topik yang tidak pernah disiapkan.",
        built: [
          "Muat naik foto papan atau taip topik, dan tutor “Lu” membina empat peringkat ringkas: kenali, fahami, gunakan, terangkan.",
          "Petunjuk dan bukannya jawapan, tiada gred, dan had lima topik terbuka pada satu masa.",
          "Kad ulang kaji selepas tiga hari, dan mod lawatan lapangan untuk muzium dan taman.",
          "Guru boleh mengikuti kemajuan dan mengedit kandungan yang dijana AI. Pelajar hanya menggunakan nama samaran tanpa identiti.",
        ],
      },
      fil: {
        region: "Latin America",
        summary:
          "Kunan ng litrato ang whiteboard at makakuha ng learning race na may apat na antas. Nagbibigay ng pahiwatig ang AI tutor nito, hindi ang sagot, at masusuri ng mga guro ang nabubuo nito.",
        audience: "Mga estudyante, guro at nangangasiwang nasa hustong gulang",
        problem:
          "Kinokopya ng mga estudyante ang whiteboard at pagkatapos ay hindi alam kung saan magsisimula, humihingi sa AI ng mga sagot na nakakalimutan nila pagdating ng exam, at nag-iipon ng mga paksang hindi nila natatapos.",
        built: [
          "Mag-upload ng larawan ng board o i-type ang paksa, at bubuo ang tutor na “Lu” ng apat na maiikling antas: kilalanin, unawain, ilapat, ipaliwanag.",
          "Pahiwatig sa halip na sagot, walang grado, at limitasyong limang bukas na paksa bawat pagkakataon.",
          "Mga review card pagkalipas ng tatlong araw, at field-trip mode para sa mga museo at parke.",
          "Masusubaybayan ng mga guro ang progreso at maie-edit ang nilalamang binuo ng AI. Anonymous na alias lang ang gamit ng mga estudyante.",
        ],
      },
      hy: {
        region: "Լատինական Ամերիկա",
        summary:
          "Լուսանկարեք գրատախտակը և ստացեք ուսուցման քառաստիճան մրցավազք։ Նրա AI դաստիարակը տալիս է հուշումներ, երբեք՝ պատասխանը, և ուսուցիչները կարող են վերանայել, թե ինչ է այն գեներացնում։",
        audience: "Սովորողներ, ուսուցիչներ և հսկող մեծահասակներ",
        problem:
          "Սովորողները պատճենում են գրատախտակը և հետո չգիտեն, թե որտեղից սկսել, AI-ից խնդրում են պատասխաններ, որոնք մոռանում են քննությանը, և կուտակում են թեմաներ, որոնք երբեք չեն ավարտում։",
        built: [
          "Վերբեռնեք գրատախտակի լուսանկարը կամ մուտքագրեք թեման, և «Lu» դաստիարակը կառուցում է չորս կարճ մակարդակ՝ ճանաչել, հասկանալ, կիրառել, բացատրել։",
          "Հուշումներ՝ պատասխանների փոխարեն, առանց գնահատականների և միաժամանակ հինգ բաց թեմայի սահմանով։",
          "Կրկնության քարտեր երեք օր հետո և ուսումնական էքսկուրսիայի ռեժիմ թանգարանների ու այգիների համար։",
          "Ուսուցիչները կարող են հետևել առաջընթացին և խմբագրել AI-ով գեներացված բովանդակությունը։ Սովորողները օգտագործում են միայն անանուն կեղծանուններ։",
        ],
      },
    },
  },
  {
    slug: "humantwin",
    image: "/images/showcase/humantwin.png",
    gradient: ["#8E1B3A", "#C8385E"],
    name: "HumanTwin",
    maker: "AeroProfit",
    makerType: "team",
    category: "education",
    events: ["hackathon-nov-2026"],
    added: "2026-11-28",
    featured: 4,
    prototype: "notDiagnosis",
    language: "es",
    url: "https://cell-ssm-use1-0005.us.portal.think4ever.com/project-8804a3dabc/77f087b504/",
    tagline: "Laboratorio de hemodinámica.",
    text: {
      en: {
        region: "Latin America",
        summary:
          "A virtual heart and circulation lab. Talk to simulated patients, run scenarios like climbing stairs, and watch the numbers change, with an AI assistant to explain them.",
        audience: "Physiology and medical students",
        problem:
          "Heart and circulation physiology is hard to picture from a textbook. Students rarely get to change one variable and watch the rest respond.",
        built: [
          "Simulated patients to talk to, each with a story and a patient file.",
          "Scenarios such as climbing stairs, resting after a walk and walking at high altitude.",
          "A rule-based model (hemo-1.0.0) that computes cardiac output, blood pressure and oxygen transport, with an AI assistant that explains the results.",
          "Guided activities, practice challenges, and a model page with assumptions, limits and sources.",
        ],
        disclaimer:
          "For learning only. Steady-state model; not for diagnosis, and the reference ranges are not clinical ranges.",
      },
      es: {
        region: "Latinoamérica",
        summary:
          "Un laboratorio virtual del corazón y la circulación. Conversa con pacientes simulados, ejecuta escenarios como subir escaleras y mira cambiar los números.",
        audience: "Estudiantes de fisiología y medicina",
        problem:
          "La fisiología del corazón y la circulación es difícil de imaginar con un libro. Los estudiantes casi nunca pueden cambiar una variable y ver cómo responde el resto.",
        built: [
          "Pacientes simulados con quienes conversar, cada uno con su historia y su ficha.",
          "Escenarios como subir escaleras, descansar después de caminar y caminar a gran altitud.",
          "Un modelo basado en reglas (hemo-1.0.0) que calcula gasto cardíaco, presión arterial y transporte de oxígeno, con un asistente de IA que explica los resultados.",
          "Actividades guiadas, retos de práctica y una página del modelo con supuestos, límites y fuentes.",
        ],
        disclaimer:
          "Solo para aprender. Modelo de estado estable; no sirve para diagnóstico y los rangos de referencia no son rangos clínicos.",
      },
      fr: {
        region: "Amérique latine",
        summary:
          "Un laboratoire virtuel du cœur et de la circulation. Échangez avec des patients simulés, lancez des scénarios comme monter des escaliers et observez les chiffres évoluer.",
        audience: "Étudiants en physiologie et en médecine",
        problem:
          "La physiologie cardiaque et circulatoire est difficile à visualiser dans un manuel. Les étudiants peuvent rarement modifier une variable et voir le reste réagir.",
        built: [
          "Des patients simulés avec qui dialoguer, chacun doté d'une histoire et d'un dossier patient.",
          "Des scénarios tels que monter des escaliers, se reposer après une marche et marcher en haute altitude.",
          "Un modèle fondé sur des règles (hemo-1.0.0) calculant débit cardiaque, pression artérielle et transport d'oxygène, avec un assistant IA qui explique les résultats.",
          "Activités guidées, défis d'entraînement et page de modèle présentant hypothèses, limites et sources.",
        ],
        disclaimer:
          "À des fins d'apprentissage uniquement. Modèle en régime permanent\u00A0; pas à visée diagnostique, et les plages de référence ne sont pas des plages cliniques.",
      },
      de: {
        region: "Lateinamerika",
        summary:
          "Ein virtuelles Herz-Kreislauf-Labor. Sprechen Sie mit simulierten Patienten, führen Sie Szenarien wie Treppensteigen aus und beobachten Sie die Werte.",
        audience: "Studierende der Physiologie und Medizin",
        problem:
          "Die Physiologie von Herz und Kreislauf lässt sich aus einem Lehrbuch schwer vorstellen. Studierende können selten eine Variable verändern und beobachten, wie der Rest reagiert.",
        built: [
          "Simulierte Patienten für Gespräche, jeder mit eigener Geschichte und Patientenakte.",
          "Szenarien wie Treppensteigen, Ausruhen nach einem Spaziergang und Gehen in großer Höhe.",
          "Ein regelbasiertes Modell (hemo-1.0.0), das Herzzeitvolumen, Blutdruck und Sauerstofftransport berechnet, samt einem KI-Assistenten zur Erklärung der Ergebnisse.",
          "Geführte Übungen, Praxisaufgaben und eine Modellseite mit Annahmen, Grenzen und Quellen.",
        ],
        disclaimer:
          "Nur zu Lernzwecken. Stationäres Modell; nicht zur Diagnose geeignet, und die Referenzbereiche sind keine klinischen Normwerte.",
      },
      it: {
        region: "America Latina",
        summary:
          "Un laboratorio virtuale di cuore e circolazione. Dialoghi con pazienti simulati, esegua scenari come salire le scale e osservi i numeri cambiare, con un assistente IA.",
        audience: "Studenti di fisiologia e di medicina",
        problem:
          "La fisiologia del cuore e della circolazione è difficile da immaginare su un libro di testo. Gli studenti raramente riescono a modificare una variabile e a osservare come reagisce il resto.",
        built: [
          "Pazienti simulati con cui dialogare, ciascuno con una storia e una cartella clinica.",
          "Scenari come salire le scale, riposare dopo una camminata e camminare ad alta quota.",
          "Un modello basato su regole (hemo-1.0.0) che calcola gittata cardiaca, pressione arteriosa e trasporto dell'ossigeno, con un assistente IA che ne spiega i risultati.",
          "Attività guidate, esercizi pratici e una pagina del modello con ipotesi, limiti e fonti.",
        ],
        disclaimer:
          "Solo a scopo didattico. Modello in stato stazionario; non per uso diagnostico e gli intervalli di riferimento non sono intervalli clinici.",
      },
      id: {
        region:
          "Amerika Latin",
        summary:
          "Laboratorium virtual jantung dan sirkulasi. Berbicaralah dengan pasien simulasi, jalankan skenario seperti menaiki tangga, dan lihat angka-angkanya berubah.",
        audience:
          "Mahasiswa fisiologi dan kedokteran",
        problem:
          "Fisiologi jantung dan sirkulasi sulit dibayangkan dari buku teks. Mahasiswa jarang bisa mengubah satu variabel dan melihat bagaimana bagian lainnya bereaksi.",
        built: [
          "Pasien simulasi untuk diajak bicara, masing-masing dengan cerita dan berkas pasien.",
          "Skenario seperti menaiki tangga, beristirahat setelah berjalan, dan berjalan di dataran tinggi.",
          "Model berbasis aturan (hemo-1.0.0) yang menghitung curah jantung, tekanan darah, dan transpor oksigen, dengan asisten AI yang menjelaskan hasilnya.",
          "Aktivitas terpandu, tantangan latihan, dan halaman model berisi asumsi, batasan, dan sumber.",
        ],
        disclaimer:
          "Hanya untuk pembelajaran. Model kondisi tunak; bukan untuk diagnosis, dan rentang acuannya bukan rentang klinis.",
      },
      tr: {
        region:
          "Latin Amerika",
        summary:
          "Sanal bir kalp ve dolaşım laboratuvarı. Simüle edilmiş hastalarla konuşun, merdiven çıkmak gibi senaryolar çalıştırın ve sayıların değişmesini izleyin.",
        audience:
          "Fizyoloji ve tıp öğrencileri",
        problem:
          "Kalp ve dolaşım fizyolojisini bir ders kitabından hayal etmek zordur. Öğrenciler nadiren tek bir değişkeni değiştirip geri kalanın nasıl tepki verdiğini izleyebilir.",
        built: [
          "Konuşulacak simüle hastalar; her birinin bir hikâyesi ve hasta dosyası var.",
          "Merdiven çıkma, yürüyüşten sonra dinlenme ve yüksek rakımda yürüme gibi senaryolar.",
          "Kalp debisini, kan basıncını ve oksijen taşınımını hesaplayan kural tabanlı bir model (hemo-1.0.0) ve sonuçları açıklayan bir yapay zekâ asistanı.",
          "Rehberli etkinlikler, alıştırma görevleri ve varsayımları, sınırları ve kaynakları içeren bir model sayfası.",
        ],
        disclaimer:
          "Yalnızca öğrenme amaçlıdır. Kararlı durum modeli; tanı için değildir ve referans aralıkları klinik aralıklar değildir.",
      },
      vi: {
        region: "Châu Mỹ Latinh",
        summary:
          "Phòng thí nghiệm tim mạch và tuần hoàn ảo. Trò chuyện với bệnh nhân mô phỏng, chạy các tình huống như leo cầu thang và quan sát các chỉ số thay đổi cùng trợ lý AI giải thích.",
        audience: "Sinh viên y khoa và sinh lý học",
        problem:
          "Sinh lý học về tim và hệ tuần hoàn rất khó hình dung chỉ qua sách giáo khoa. Sinh viên hiếm khi có cơ hội thay đổi một biến số rồi quan sát phản ứng của phần còn lại.",
        built: [
          "Các bệnh nhân mô phỏng để trò chuyện, mỗi trường hợp đều có câu chuyện và hồ sơ bệnh án riêng.",
          "Các tình huống thực hành như leo cầu thang, nghỉ ngơi sau khi đi bộ và đi bộ ở độ cao lớn.",
          "Mô hình dựa trên quy tắc (hemo-1.0.0) tính toán cung lượng tim, huyết áp và vận chuyển oxy, kèm trợ lý AI giải thích kết quả.",
          "Các hoạt động có hướng dẫn, thử thách thực hành và trang mô hình ghi rõ giả định, giới hạn và nguồn tham khảo.",
        ],
        disclaimer:
          "Chỉ dùng cho mục đích học tập. Mô hình trạng thái ổn định; không dùng để chẩn đoán và các khoảng tham chiếu không phải khoảng lâm sàng.",
      },
      pt: {
        region: "América Latina",
        summary:
          "Laboratório virtual do coração e da circulação. Converse com pacientes simulados, simule subir escadas e veja os números mudarem com explicação de IA.",
        audience: "Estudantes de fisiologia e medicina",
        problem:
          "A fisiologia cardíaca e circulatória é difícil de visualizar em livros. Os alunos raramente conseguem alterar uma variável e observar como o restante reage.",
        built: [
          "Pacientes simulados para conversar, cada um com sua história e prontuário.",
          "Cenários como subir escadas, descansar após caminhada e caminhar em grande altitude.",
          "Um modelo baseado em regras (hemo-1.0.0) que calcula débito cardíaco, pressão arterial e transporte de oxigênio, com assistente de IA que explica os resultados.",
          "Atividades guiadas, desafios práticos e página do modelo com premissas, limites e fontes.",
        ],
        disclaimer:
          "Apenas para aprendizado. Modelo em estado estacionário; não se destina a diagnóstico e as faixas de referência não são faixas clínicas.",
      },
      da: {
        region: "Latinamerika",
        summary:
          "Et virtuelt hjerte- og kredsløbslaboratorium. Tal med simulerede patienter, kør scenarier som at gå op ad trapper og se tallene ændre sig, forklaret af en AI-assistent.",
        audience: "Fysiologi- og medicinstuderende",
        problem:
          "Hjerte- og kredsløbsfysiologi er svær at forestille sig ud fra en lærebog. Studerende får sjældent mulighed for at ændre én variabel og se resten reagere.",
        built: [
          "Simulerede patienter at tale med, hver med sin egen historie og patientjournal.",
          "Scenarier som at gå op ad trapper, hvile efter en gåtur og gå i stor højde.",
          "En regelbaseret model (hemo-1.0.0), der beregner hjertets minutvolumen, blodtryk og ilttransport, med en AI-assistent, der forklarer resultaterne.",
          "Guidede aktiviteter, øvelsesopgaver og en modelside med antagelser, begrænsninger og kilder.",
        ],
        disclaimer:
          "Kun til læring. Stationær model; ikke til diagnosticering, og referenceintervallerne er ikke kliniske intervaller.",
      },
      sv: {
        region: "Latinamerika",
        summary:
          "Ett virtuellt hjärt- och cirkulationslabb. Prata med simulerade patienter, kör scenarier som att gå i trappor och se värdena förändras med förklaringar från en AI-assistent.",
        audience: "Fysiologi- och medicinstudenter",
        problem:
          "Hjärtats och cirkulationens fysiologi är svår att föreställa sig utifrån en lärobok. Studenter får sällan möjlighet att ändra en variabel och se hur resten svarar.",
        built: [
          "Simulerade patienter att prata med, var och en med en berättelse och en patientjournal.",
          "Scenarier som att gå uppför trappor, vila efter en promenad och promenera på hög höjd.",
          "En regelbaserad modell (hemo-1.0.0) som beräknar hjärtminutvolym, blodtryck och syretransport, med en AI-assistent som förklarar resultaten.",
          "Styrda aktiviteter, övningsutmaningar och en modellsida med antaganden, begränsningar och källor.",
        ],
        disclaimer:
          "Endast för inlärning. Steady-state-modell; inte för diagnos, och referensintervallen är inte kliniska intervall.",
      },
      fi: {
        region: "Latinalainen Amerikka",
        summary:
          "Virtuaalinen sydän- ja verenkiertofysiologian laboratorio. Keskustele simuloitujen potilaiden kanssa, aja skenaarioita kuten portaiden nousu ja seuraa arvojen muuttumista tekoälyavustajan selitysten kera.",
        audience: "Fysiologian ja lääketieteen opiskelijat",
        problem:
          "Sydämen ja verenkierron fysiologiaa on vaikea hahmottaa oppikirjasta. Opiskelijat pääsevät harvoin muuttamaan yhtä muuttujaa ja katsomaan, miten muut reagoivat.",
        built: [
          "Simuloituja potilaita, joiden kanssa keskustella – jokaisella on tarina ja potilastiedosto.",
          "Skenaarioita, kuten portaiden nousu, lepo kävelyn jälkeen ja kävely korkeassa ilmanalassa.",
          "Sääntöpohjainen malli (hemo-1.0.0), joka laskee sydämen minuuttitilavuuden, verenpaineen ja hapenkuljetuksen, sekä tekoälyavustaja tulosten selittämiseen.",
          "Ohjattuja harjoituksia, harjoittelutehtäviä ja mallisivu oletuksineen, rajoituksineen ja lähteineen.",
        ],
        disclaimer:
          "Vain oppimiskäyttöön. Vakaatilan malli; ei diagnoosikäyttöön, eivätkä viitearvoalueet ole kliinisiä viitearvoja.",
      },
      bg: {
        region: "Латинска Америка",
        summary:
          "Виртуална лаборатория за сърцето и кръвообращението. Разговаряйте със симулирани пациенти, изпълнявайте сценарии като изкачване на стълби и наблюдавайте промяната на показателите с обяснения от ИИ асистент.",
        audience: "Студенти по физиология и медицина",
        problem:
          "Физиологията на сърцето и кръвообращението трудно се представя от учебник. Студентите рядко имат възможност да променят една променлива и да видят реакцията на останалите.",
        built: [
          "Симулирани пациенти за разговор — всеки със своя история и пациентско досие.",
          "Сценарии като изкачване на стълби, почивка след разходка и ходене на голяма надморска височина.",
          "Модел на база правила (hemo-1.0.0), изчисляващ сърдечния дебит, кръвното налягане и преноса на кислород, с ИИ асистент за обяснение на резултатите.",
          "Насочвани упражнения, практически задачи и страница на модела с допускания, ограничения и източници.",
        ],
        disclaimer:
          "Само за обучение. Стационарен модел; не служи за диагностика, а референтните стойности не са клинични норми.",
      },
      uk: {
        region: "Латинська Америка",
        summary:
          "Віртуальна лабораторія серця та кровообігу. Спілкуйтеся з імітованими пацієнтами, запускайте сценарії на кшталт підйому сходами й дивіться, як змінюються числа, а ШІ-асистент їх пояснює.",
        audience: "Студенти-фізіологи та медики",
        problem:
          "Фізіологію серця й кровообігу важко уявити за підручником. Студенти рідко можуть змінити одну змінну й побачити, як реагує решта.",
        built: [
          "Імітовані пацієнти для розмови, кожен зі своєю історією та карткою.",
          "Сценарії на кшталт підйому сходами, відпочинку після прогулянки та ходьби на великій висоті.",
          "Модель на основі правил (hemo-1.0.0), що обчислює серцевий викид, артеріальний тиск і транспорт кисню, а ШІ-асистент пояснює результати.",
          "Керовані заняття, практичні завдання й сторінка моделі з припущеннями, обмеженнями та джерелами.",
        ],
        disclaimer:
          "Лише для навчання. Модель сталого стану; не для діагностики, а референтні діапазони не є клінічними.",
      },
      ro: {
        region: "America Latină",
        summary:
          "Un laborator virtual al inimii și al circulației. Vorbiți cu pacienți simulați, rulați scenarii precum urcatul scărilor și urmăriți cum se schimbă valorile, cu un asistent AI care le explică.",
        audience: "Studenți la fiziologie și medicină",
        problem:
          "Fiziologia inimii și a circulației este greu de imaginat dintr-un manual. Studenții rareori pot modifica o variabilă și vedea cum răspund celelalte.",
        built: [
          "Pacienți simulați cu care puteți vorbi, fiecare cu o poveste și o fișă de pacient.",
          "Scenarii precum urcatul scărilor, odihna după o plimbare și mersul la altitudine mare.",
          "Un model bazat pe reguli (hemo-1.0.0) care calculează debitul cardiac, tensiunea arterială și transportul oxigenului, cu un asistent AI care explică rezultatele.",
          "Activități ghidate, provocări de exersare și o pagină a modelului cu ipoteze, limite și surse.",
        ],
        disclaimer:
          "Doar pentru învățare. Model în regim staționar; nu este pentru diagnostic, iar intervalele de referință nu sunt intervale clinice.",
      },
      ru: {
        region: "Латинская Америка",
        summary:
          "Виртуальная лаборатория сердца и кровообращения. Общайтесь с симулированными пациентами, запускайте сценарии вроде подъёма по лестнице и смотрите, как меняются показатели, а ИИ-ассистент объяснит их.",
        audience: "Студенты-физиологи и медики",
        problem:
          "Физиологию сердца и кровообращения трудно представить по учебнику. Студенты редко могут изменить одну переменную и увидеть, как реагирует остальное.",
        built: [
          "Симулированные пациенты, с которыми можно общаться: у каждого своя история и карта пациента.",
          "Сценарии: подъём по лестнице, отдых после прогулки и ходьба на большой высоте.",
          "Модель на основе правил (hemo-1.0.0), вычисляющая сердечный выброс, артериальное давление и транспорт кислорода, с ИИ-ассистентом, объясняющим результаты.",
          "Управляемые занятия, практические задания и страница модели с допущениями, ограничениями и источниками.",
        ],
        disclaimer:
          "Только для обучения. Модель стационарного состояния; не для постановки диагноза, а референсные диапазоны не являются клиническими.",
      },
      hr: {
        region: "Latinska Amerika",
        summary:
          "Virtualni laboratorij srca i krvotoka. Razgovarajte sa simuliranim pacijentima, pokrenite scenarije poput penjanja stepenicama i gledajte kako se brojevi mijenjaju, uz AI asistenta koji ih objašnjava.",
        audience: "Studenti fiziologije i medicine",
        problem:
          "Fiziologiju srca i krvotoka teško je zamisliti iz udžbenika. Studenti rijetko mogu promijeniti jednu varijablu i gledati kako reagira ostatak.",
        built: [
          "Simulirani pacijenti s kojima se može razgovarati, svaki s pričom i kartonom.",
          "Scenariji poput penjanja stepenicama, odmora nakon šetnje i hodanja na velikoj nadmorskoj visini.",
          "Model temeljen na pravilima (hemo-1.0.0) koji računa minutni volumen srca, krvni tlak i prijenos kisika, uz AI asistenta koji objašnjava rezultate.",
          "Vođene aktivnosti, izazovi za vježbu i stranica modela s pretpostavkama, ograničenjima i izvorima.",
        ],
        disclaimer:
          "Samo za učenje. Model stabilnog stanja; nije za dijagnozu, a referentni rasponi nisu klinički rasponi.",
      },
      el: {
        region: "Λατινική Αμερική",
        summary:
          "Ένα εικονικό εργαστήριο καρδιάς και κυκλοφορίας. Μιλήστε με προσομοιωμένους ασθενείς, τρέξτε σενάρια όπως το ανέβασμα σκάλας και δείτε τους αριθμούς να αλλάζουν, με έναν βοηθό AI να τους εξηγεί.",
        audience: "Φοιτητές φυσιολογίας και ιατρικής",
        problem:
          "Η φυσιολογία της καρδιάς και της κυκλοφορίας είναι δύσκολο να φανταστεί κανείς από ένα εγχειρίδιο. Οι φοιτητές σπάνια μπορούν να αλλάξουν μία μεταβλητή και να δουν τις υπόλοιπες να ανταποκρίνονται.",
        built: [
          "Προσομοιωμένοι ασθενείς για συνομιλία, ο καθένας με ιστορικό και φάκελο ασθενούς.",
          "Σενάρια όπως ανέβασμα σκάλας, ξεκούραση μετά από περπάτημα και περπάτημα σε μεγάλο υψόμετρο.",
          "Ένα μοντέλο βασισμένο σε κανόνες (hemo-1.0.0) που υπολογίζει καρδιακή παροχή, αρτηριακή πίεση και μεταφορά οξυγόνου, με βοηθό AI που εξηγεί τα αποτελέσματα.",
          "Καθοδηγούμενες δραστηριότητες, προκλήσεις εξάσκησης και μια σελίδα μοντέλου με παραδοχές, όρια και πηγές.",
        ],
        disclaimer:
          "Μόνο για μάθηση. Μοντέλο σταθερής κατάστασης· δεν προορίζεται για διάγνωση και τα εύρη αναφοράς δεν είναι κλινικά εύρη.",
      },
      zh: {
        region: "拉丁美洲",
        summary:
          "一个虚拟的心脏与循环系统实验室。与模拟患者交谈，运行爬楼梯等场景，观察数值如何变化，并由 AI 助手为您讲解。",
        audience: "生理学和医学专业的学生",
        problem:
          "仅凭教科书很难想象心脏和循环系统的生理学。学生很少有机会改变一个变量，并观察其余部分如何响应。",
        built: [
          "可与之交谈的模拟患者，每位都有自己的背景故事和病历档案。",
          "爬楼梯、散步后休息、高海拔行走等场景。",
          "一个基于规则的模型（hemo-1.0.0），可计算心输出量、血压和氧运输，并由 AI 助手解释结果。",
          "引导式活动、练习挑战，以及包含假设、局限和来源的模型页面。",
        ],
        disclaimer:
          "仅供学习使用。稳态模型；不用于诊断，参考范围也不是临床范围。",
      },
      ja: {
        region: "ラテンアメリカ",
        summary:
          "仮想の心臓・循環器ラボです。模擬患者と対話し、階段を上るなどのシナリオを実行して数値の変化を観察し、AIアシスタントの解説を受けられます。",
        audience: "生理学および医学を学ぶ学生",
        problem:
          "心臓と循環の生理学は教科書だけではイメージしづらく、学生がひとつの変数を変えて他の数値がどう反応するか試す機会は滅多にありません。",
        built: [
          "それぞれ病歴とカルテを持つ模擬患者との対話機能。",
          "階段昇降、散歩後の休息、高地歩行などのシナリオを実行可能。",
          "心拍出量、血圧、酸素輸送を計算するルールベースモデル（hemo-1.0.0）と、結果を解説するAIアシスタント。",
          "ガイド付きアクティビティ、演習課題、前提・限界・出典をまとめたモデル解説ページを搭載。",
        ],
        disclaimer:
          "学習専用です。定常状態モデルであり診断目的には使用できません。基準範囲も臨床基準ではありません。",
      },
      ko: {
        region: "라틴 아메리카",
        summary:
          "가상 심장·순환계 실험실입니다. 시뮬레이션 환자와 대화하고 계단 오르기 같은 시나리오를 실행해 수치 변화를 관찰하며 AI 어시스턴트의 설명을 들을 수 있습니다.",
        audience: "생리학 및 의학 전공 학생",
        problem:
          "심장과 혈액 순환의 생리학은 교과서만으로 머릿속에 그리기 어렵습니다. 학생이 변수 하나를 바꾸고 나머지가 어떻게 반응하는지 직접 관찰할 기회는 드뭅니다.",
        built: [
          "각자 사연과 환자 기록을 가진 시뮬레이션 환자와 직접 대화할 수 있습니다.",
          "계단 오르기, 산책 후 휴식, 고지대 걷기 등의 시나리오를 제공합니다.",
          "심박출량, 혈압 및 산소 운반을 계산하는 규칙 기반 모델(hemo-1.0.0)과 결과를 설명해 주는 AI 어시스턴트를 탑재했습니다.",
          "가이드 활동, 연습 과제, 그리고 가정·한계·출처가 정리된 모델 안내 페이지를 제공합니다.",
        ],
        disclaimer:
          "학습 전용입니다. 정상 상태(steady-state) 모델이므로 진단용으로 사용할 수 없으며 참고 범위는 임상 기준치가 아닙니다.",
      },
      ar: {
        region: "أمريكا اللاتينية",
        summary:
          "مختبر افتراضي للقلب والدورة الدموية. تحاور مع مرضى محاكَين، وشغّل سيناريوهات مثل صعود الدرج، وشاهد الأرقام تتغيّر مع مساعد ذكاء اصطناعي يشرحها.",
        audience: "طلاب الفسيولوجيا والطب",
        problem:
          "يصعب تخيّل فسيولوجيا القلب والدورة الدموية من الكتب الدراسية وحدها، ونادرًا ما تتاح للطلاب فرصة تغيير متغيّر واحد ومراقبة استجابة البقية.",
        built: [
          "مرضى محاكَون للحوار معهم، لكل منهم قصته وملفه الطبي.",
          "سيناريوهات مثل صعود الدرج، والراحة بعد المشي، والمشي على ارتفاعات عالية.",
          "نموذج قائم على القواعد (hemo-1.0.0) يحسب النتاج القلبي وضغط الدم ونقل الأكسجين، مع مساعد ذكاء اصطناعي يشرح النتائج.",
          "أنشطة موجّهة وتحديات تدريبية وصفحة للنموذج تبيّن الافتراضات والحدود والمصادر.",
        ],
        disclaimer:
          "للتعلّم فقط. نموذج حالة مستقرة؛ ليس للتشخيص الطبي، والنطاقات المرجعية ليست نطاقات سريرية.",
      },
      bn: {
        region: "ল্যাটিন আমেরিকা",
        summary:
          "একটি ভার্চুয়াল হৃদ্‌যন্ত্র ও রক্ত সঞ্চালন ল্যাব। সিমুলেটেড রোগীদের সাথে কথা বলুন, সিঁড়ি বেয়ে ওঠার মতো পরিস্থিতি চালান এবং সংখ্যা বদলাতে দেখুন, ব্যাখ্যা করতে একটি AI সহকারীসহ।",
        audience: "ফিজিওলজি ও মেডিকেল শিক্ষার্থী",
        problem:
          "পাঠ্যবই থেকে হৃদ্‌যন্ত্র ও রক্ত সঞ্চালনের ফিজিওলজি কল্পনা করা কঠিন। শিক্ষার্থীরা একটি চলক বদলে বাকিগুলোর সাড়া দেখার সুযোগ খুব কমই পায়।",
        built: [
          "কথা বলার জন্য সিমুলেটেড রোগী, প্রত্যেকের একটি গল্প ও রোগীর ফাইল আছে।",
          "সিঁড়ি বেয়ে ওঠা, হাঁটার পরে বিশ্রাম এবং উচ্চতায় হাঁটার মতো পরিস্থিতি।",
          "একটি নিয়মভিত্তিক মডেল (hemo-1.0.0), যা কার্ডিয়াক আউটপুট, রক্তচাপ ও অক্সিজেন পরিবহন হিসাব করে, আর একটি AI সহকারী ফলাফল ব্যাখ্যা করে।",
          "নির্দেশিত কার্যক্রম, অনুশীলনের চ্যালেঞ্জ এবং অনুমান, সীমা ও সূত্রসহ একটি মডেল পেজ।",
        ],
        disclaimer:
          "শুধু শেখার জন্য। স্থির-অবস্থার মডেল; রোগ নির্ণয়ের জন্য নয়, এবং রেফারেন্স পরিসর ক্লিনিক্যাল পরিসর নয়।",
      },
      nl: {
        region: "Latijns-Amerika",
        summary:
          "Een virtueel hart- en bloedsomlooplab. Spreek met gesimuleerde patiënten, voer scenario's uit zoals traplopen en zie de waarden veranderen, met een AI-assistent die ze uitlegt.",
        audience: "Studenten fysiologie en geneeskunde",
        problem:
          "Hart- en bloedsomloopfysiologie is lastig voor te stellen vanuit een studieboek. Studenten kunnen zelden één variabele aanpassen en zien hoe de rest reageert.",
        built: [
          "Gesimuleerde patiënten om mee te praten, elk met een eigen verhaal en patiëntdossier.",
          "Scenario's zoals traplopen, uitrusten na een wandeling en wandelen op grote hoogte.",
          "Een regelgebaseerd model (hemo-1.0.0) dat hartminuutvolume, bloeddruk en zuurstoftransport berekent, met een AI-assistent die de uitkomsten uitlegt.",
          "Begeleide activiteiten, oefenuitdagingen en een modelpagina met aannames, grenzen en bronnen.",
        ],
        disclaimer:
          "Alleen voor onderwijsdoeleinden. Steady-state-model; niet voor diagnose, en de referentiewaarden zijn geen klinische waarden.",
      },
      hi: {
        region: "लैटिन अमेरिका",
        summary:
          "एक वर्चुअल हृदय और रक्त परिसंचरण प्रयोगशाला। सिम्युलेटेड रोगियों से बात करें, सीढ़ियाँ चढ़ने जैसे परिदृश्य चलाएँ और नंबर बदलते देखें, साथ में उन्हें समझाने वाला AI सहायक।",
        audience: "फिजियोलॉजी और चिकित्सा के छात्र",
        problem:
          "किताब से हृदय और रक्त परिसंचरण की कार्यप्रणाली की कल्पना करना कठिन है। छात्रों को शायद ही कभी एक चर बदलकर बाकी तंत्र की प्रतिक्रिया देखने का मौका मिलता है।",
        built: [
          "बातचीत के लिए सिम्युलेटेड रोगी, प्रत्येक की अपनी कहानी और रोगी फ़ाइल के साथ।",
          "सीढ़ियाँ चढ़ना, टहलने के बाद आराम करना और अधिक ऊँचाई पर चलना जैसे परिदृश्य।",
          "एक नियम-आधारित मॉडल (hemo-1.0.0) जो कार्डियक आउटपुट, रक्तचाप और ऑक्सीजन परिवहन की गणना करता है, और परिणाम समझाने वाला AI सहायक।",
          "मार्गदर्शित गतिविधियाँ, अभ्यास चुनौतियाँ, और मान्यताओं, सीमाओं व स्रोतों वाला मॉडल पेज।",
        ],
        disclaimer:
          "केवल सीखने के लिए। स्टेडी-स्टेट मॉडल; निदान के लिए नहीं, और संदर्भ सीमाएँ क्लिनिकल सीमाएँ नहीं हैं।",
      },
      hu: {
        region: "Latin-Amerika",
        summary:
          "Virtuális szív- és keringési labor. Beszélgessen szimulált betegekkel, futtasson olyan forgatókönyveket, mint a lépcsőmászás, és figyelje, hogyan változnak a számok, AI-asszisztenssel, amely elmagyarázza őket.",
        audience:
          "Élettan- és orvostanhallgatók",
        problem:
          "A szív és a keringés élettanát nehéz elképzelni egy tankönyvből. A diákok ritkán változtathatnak meg egy változót, és figyelhetik, hogyan reagál a többi.",
        built: [
          "Szimulált betegek, akikkel beszélgetni lehet, mindegyiknek története és betegdossziéja van.",
          "Forgatókönyvek, például lépcsőmászás, pihenés séta után és séta nagy magasságban.",
          "Szabályalapú modell (hemo-1.0.0), amely kiszámítja a perctérfogatot, a vérnyomást és az oxigénszállítást, AI-asszisztenssel, amely elmagyarázza az eredményeket.",
          "Irányított tevékenységek, gyakorlófeladatok és egy modelloldal a feltevésekkel, korlátokkal és forrásokkal.",
        ],
        disclaimer:
          "Csak tanulási célra. Állandósult állapotú modell; nem diagnosztikai célú, és a referenciatartományok nem klinikai tartományok.",
      },
      ms: {
        region: "Amerika Latin",
        summary:
          "Makmal maya jantung dan peredaran darah. Bercakap dengan pesakit simulasi, jalankan senario seperti mendaki tangga, dan lihat nombor berubah, dengan pembantu AI untuk menerangkannya.",
        audience: "Pelajar fisiologi dan perubatan",
        problem:
          "Fisiologi jantung dan peredaran darah sukar dibayangkan daripada buku teks. Pelajar jarang dapat mengubah satu pemboleh ubah dan melihat yang lain bertindak balas.",
        built: [
          "Pesakit simulasi untuk diajak bercakap, masing-masing dengan kisah dan fail pesakit.",
          "Senario seperti mendaki tangga, berehat selepas berjalan dan berjalan di altitud tinggi.",
          "Model berasaskan peraturan (hemo-1.0.0) yang mengira output jantung, tekanan darah dan pengangkutan oksigen, dengan pembantu AI yang menerangkan keputusan.",
          "Aktiviti berpandu, cabaran latihan, dan halaman model dengan andaian, had dan sumber.",
        ],
        disclaimer:
          "Untuk pembelajaran sahaja. Model keadaan mantap; bukan untuk diagnosis, dan julat rujukan bukan julat klinikal.",
      },
      fil: {
        region: "Latin America",
        summary:
          "Isang virtual na lab ng puso at sirkulasyon. Makipag-usap sa mga simulated na pasyente, magpatakbo ng mga senaryo gaya ng pag-akyat ng hagdan, at panoorin ang pagbabago ng mga numero, na may AI assistant na magpapaliwanag nito.",
        audience: "Mga estudyante ng physiology at medisina",
        problem:
          "Mahirap isipin mula sa textbook ang physiology ng puso at sirkulasyon. Bihirang makapagbago ang mga estudyante ng isang variable at mapanood ang pagtugon ng iba.",
        built: [
          "Mga simulated na pasyenteng makakausap, bawat isa ay may kuwento at patient file.",
          "Mga senaryo gaya ng pag-akyat ng hagdan, pagpapahinga pagkatapos maglakad, at paglalakad sa mataas na lugar.",
          "Rule-based na model (hemo-1.0.0) na nagkokompyut ng cardiac output, presyon ng dugo at oxygen transport, na may AI assistant na nagpapaliwanag ng mga resulta.",
          "Mga gabay na aktibidad, practice challenge, at page ng model na may mga palagay, limitasyon at pinagmulan.",
        ],
        disclaimer:
          "Para sa pag-aaral lang. Steady-state na model; hindi para sa diagnosis, at hindi klinikal na saklaw ang mga reference range.",
      },
      hy: {
        region: "Լատինական Ամերիկա",
        summary:
          "Սրտի և արյան շրջանառության վիրտուալ լաբորատորիա։ Խոսեք սիմուլյացված հիվանդների հետ, գործարկեք սցենարներ, ինչպիսին է աստիճաններով բարձրանալը, և դիտեք, թե ինչպես են թվերը փոխվում՝ AI օգնականի բացատրություններով։",
        audience: "Ֆիզիոլոգիայի և բժշկության ուսանողներ",
        problem:
          "Սրտի և արյան շրջանառության ֆիզիոլոգիան դժվար է պատկերացնել դասագրքից։ Ուսանողները հազվադեպ են կարողանում փոխել մեկ փոփոխական և տեսնել, թե ինչպես են արձագանքում մնացածը։",
        built: [
          "Սիմուլյացված հիվանդներ՝ խոսելու համար, յուրաքանչյուրը՝ պատմությամբ և հիվանդի քարտով։",
          "Սցենարներ, ինչպիսիք են աստիճաններով բարձրանալը, քայլելուց հետո հանգստանալը և բարձր բարձրության վրա քայլելը։",
          "Կանոնների վրա հիմնված մոդել (hemo-1.0.0), որը հաշվում է սրտի արտադրողականությունը, արյան ճնշումը և թթվածնի տեղափոխումը՝ AI օգնականով, որը բացատրում է արդյունքները։",
          "Առաջնորդվող գործողություններ, վարժանքային մարտահրավերներ և մոդելի էջ՝ ենթադրություններով, սահմաններով և աղբյուրներով։",
        ],
        disclaimer:
          "Միայն ուսուցման համար։ Կայուն վիճակի մոդել. ախտորոշման համար չէ, և հղման տիրույթները կլինիկական տիրույթներ չեն։",
      },
    },
  },
];
