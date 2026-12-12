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
    },
  },
];
