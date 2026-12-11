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
          "Shows patients and caregivers whether their health insurer is still within its legal deadline, with a green, amber or red light, and helps write the complaint when it is late.",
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
          "Zeigt Patienten und Angehörigen per grünem, gelbem oder rotem Signal, ob ihre Krankenversicherung noch innerhalb der gesetzlichen Frist liegt, und hilft bei Fristüberschreitung beim Verfassen der Beschwerde.",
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
          "Mostra a pazienti e familiari se la loro assicurazione sanitaria è ancora entro il termine di legge, con un semaforo verde, giallo o rosso, e aiuta a redigere il reclamo quando è in ritardo.",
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
          "Guides people whose health procedure is stuck at their insurer: where it stands, the next step with its official source, and help writing the request. No account and nothing stored.",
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
          "Orienta a quienes tienen un trámite de salud detenido en su EPS: en qué punto está, el siguiente paso con su fuente oficial y ayuda para redactar la solicitud. Sin cuenta y sin guardar nada.",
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
          "Accompagne les personnes dont une démarche de santé est bloquée auprès de leur assureur\u00A0: état d'avancement, étape suivante avec source officielle et aide à la rédaction. Sans compte ni stockage.",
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
          "Begleitet Menschen, deren Gesundheitsverfahren bei ihrer Versicherung feststeckt: aktueller Stand, nächster Schritt mit offizieller Quelle und Hilfe beim Formulieren des Antrags. Ohne Konto und ohne Speicherung.",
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
          "Guida chi ha una pratica sanitaria bloccata presso la propria assicurazione: a che punto è, il passo successivo con la relativa fonte ufficiale e aiuto nella stesura della richiesta. Nessun account e nulla viene archiviato.",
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
          "Photographiez le tableau et lancez un parcours d'apprentissage en quatre niveaux. Son tuteur IA donne des indices, jamais la réponse, et les enseignants peuvent réviser ce qu'il génère.",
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
          "Fotografieren Sie die Tafel und starten Sie ein Lernrennen in vier Stufen. Der KI-Tutor gibt Hinweise, niemals die Lösung, und Lehrkräfte können die generierten Inhalte prüfen.",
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
          "Fotografi la lavagna e ottenga una gara di apprendimento a quattro livelli. Il suo tutor IA dà suggerimenti, mai la risposta, e gli insegnanti possono rivedere ciò che genera.",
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
          "Un laboratorio virtual del corazón y la circulación. Conversa con pacientes simulados, ejecuta escenarios como subir escaleras y mira cómo cambian los números, con un asistente de IA que los explica.",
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
          "Un laboratoire virtuel du cœur et de la circulation. Échangez avec des patients simulés, lancez des scénarios comme monter des escaliers et observez les chiffres évoluer, avec un assistant IA pour les expliquer.",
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
          "Ein virtuelles Herz-Kreislauf-Labor. Sprechen Sie mit simulierten Patienten, führen Sie Szenarien wie Treppensteigen durch und beobachten Sie die Werte — erklärt von einem KI-Assistenten.",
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
          "Un laboratorio virtuale di cuore e circolazione. Dialoghi con pazienti simulati, esegua scenari come salire le scale e osservi i numeri cambiare, con un assistente IA che li spiega.",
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
    },
  },
];
