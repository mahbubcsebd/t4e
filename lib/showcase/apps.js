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
    },
  },
];
