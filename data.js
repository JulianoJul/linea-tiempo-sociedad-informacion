/**
 * Datos de la Línea de Tiempo Interactiva — Grupo 4 (2000 – Actualidad)
 * Paleta: Gruvbox (tema claro predeterminado + soporte tema oscuro)
 * Texto conciso y puntual (Alcances + Beneficio) diseñado para acompañarse con narración.
 */

window.TIMELINE_INTRO = {
  id: "intro",
  title: "Introducción · Grupo 4",
  audio: "audio/intro.mp3"
};

window.TIMELINE_EVENTS = [
  {
    id: "y2000",
    audio: "audio/y2000.mp3",
    year: "2000–2003",
    shortYear: "2000",
    era: "Conocimiento abierto",
    accentLight: "#076678",
    accentDark: "#83a598",
    title: "Banda Ancha y Acceso Global",
    summary:
      "Tras ARPANET y el protocolo HTTP, la banda ancha y Wikipedia abren el conocimiento a hogares y pequeñas empresas.",
    pillars: {
      sociedad: "Internet deja de ser solo corporativo o académico y llega a la vida cotidiana.",
      informacion: "El saber pasa de enciclopedias impresas a plataformas abiertas y colaborativas.",
      tecnologia: "Banda ancha (ADSL/cable), Wi-Fi doméstico, Google, Wikipedia y VoIP."
    },
    alcances: [
      { label: "2000", text: "Expansión de banda ancha residencial y comercio electrónico." },
      { label: "2001", text: "Nace Wikipedia: conocimiento libre construido entre todos." },
      { label: "2003", text: "LinkedIn y Skype impulsan redes profesionales y voz por Internet." }
    ],
    beneficio: "Democratizó el acceso rápido a la información desde cualquier hogar o universidad.",
    metric: { value: "361 M → 778 M", label: "Usuarios conectados (2000–2003)" },
    visualType: "knowledge"
  },
  {
    id: "y2004",
    audio: "audio/y2004.mp3",
    year: "2004–2006",
    shortYear: "2004",
    era: "Web 2.0 y Multimedia",
    accentLight: "#8f3f71",
    accentDark: "#d3869b",
    title: "Web 2.0 y Redes Sociales",
    summary:
      "La Web evoluciona de páginas HTML estáticas a espacios participativos donde el usuario crea contenido multimedia.",
    pillars: {
      sociedad: "Surgen comunidades globales y el usuario prosumidor que crea y debate.",
      informacion: "Video, audio e imágenes en tiempo real reemplazan la lectura pasiva.",
      tecnologia: "Web dinámica, streaming masivo de video y plataformas sociales universitarias."
    },
    alcances: [
      { label: "2004", text: "Facebook nace en un campus universitario y conecta a millones." },
      { label: "2005", text: "YouTube populariza la creación y difusión de video en línea." },
      { label: "2006", text: "Twitter inaugura el flujo informativo inmediato en tiempo real." }
    ],
    beneficio: "Dio voz global a cualquier ciudadano para comunicar, colaborar y compartir ideas.",
    metric: { value: "1.100 M", label: "Personas en la era social y multimedia" },
    visualType: "social"
  },
  {
    id: "y2007",
    audio: "audio/y2007.mp3",
    year: "2007–2008",
    shortYear: "2007",
    era: "Revolución móvil",
    accentLight: "#427b58",
    accentDark: "#8ec07c",
    title: "Smartphones e Internet Móvil",
    summary:
      "Con iPhone y Android la informática sale del escritorio y se vuelve un ordenador portátil siempre conectado.",
    pillars: {
      sociedad: "Comunicación instantánea, mapas y servicios digitales disponibles 24/7.",
      informacion: "Datos inmediatos, geolocalizados y adaptados a aplicaciones móviles.",
      tecnologia: "Pantallas táctiles, iOS, Android, tiendas de apps y redes móviles 3G."
    },
    alcances: [
      { label: "2007", text: "Primer iPhone: telefonía, multimedia y navegador web en un dispositivo." },
      { label: "2008", text: "Despegue de Android, App Store y Google Play." },
      { label: "Salto", text: "De ordenadores gigantes en los 50 a potencia de cómputo en el bolsillo." }
    ],
    beneficio: "Hizo la conectividad portátil y accesible en cualquier momento y lugar.",
    metric: { value: "1.570 M", label: "Usuarios conectados; auge del tráfico móvil" },
    visualType: "mobile"
  },
  {
    id: "y2009",
    audio: "audio/y2009.mp3",
    year: "2009–2011",
    shortYear: "2010",
    era: "Nube y Big Data",
    accentLight: "#af3a03",
    accentDark: "#fe8019",
    title: "Cloud Computing, 4G y Datos",
    summary:
      "La información escala hacia centros de datos en la nube con redes 4G y análisis masivo de datos.",
    pillars: {
      sociedad: "Emprendedores y pymes compiten globalmente sin costosos servidores propios.",
      informacion: "Los datos digitales se analizan a gran escala para tomar decisiones.",
      tecnologia: "Computación en la nube (SaaS), 4G LTE, WhatsApp y estándar HTML5."
    },
    alcances: [
      { label: "2009", text: "Nace WhatsApp y despegan las redes comerciales 4G LTE." },
      { label: "2010", text: "Adopción masiva del almacenamiento y trabajo colaborativo en la nube." },
      { label: "2011", text: "El Big Data impulsa la analítica en salud, ciencia y negocios." }
    ],
    beneficio: "Redujo costos tecnológicos y permitió colaborar en tiempo real desde la nube.",
    metric: { value: "2.200 M", label: "Casi un tercio del planeta conectado" },
    visualType: "cloud"
  },
  {
    id: "y2012",
    audio: "audio/y2012.mp3",
    year: "2012–2015",
    shortYear: "2013",
    era: "IoT y Economía Digital",
    accentLight: "#79740e",
    accentDark: "#b8bb26",
    title: "Objetos Conectados (IoT)",
    summary:
      "Internet enlaza relojes, hogares, sensores e industrias mientras se consolidan el comercio y los pagos digitales.",
    pillars: {
      sociedad: "Nuevos modelos de consumo, movilidad y servicios mediante plataformas digitales.",
      informacion: "Sensores físicos generan datos continuos en tiempo real.",
      tecnologia: "Internet de las Cosas (IoT), wearables, pagos digitales y cifrado HTTPS."
    },
    alcances: [
      { label: "IoT", text: "Relojes inteligentes, domótica y sensores industriales conectados." },
      { label: "Seguridad", text: "Masificación de HTTPS para proteger transferencias de datos." },
      { label: "Inmersión", text: "Renacimiento de la Realidad Virtual y gráficos interactivos web." }
    ],
    beneficio: "Automatizó procesos cotidianos e hizo más seguras las operaciones en línea.",
    metric: { value: "3.200 M", label: "Usuarios + miles de millones de sensores" },
    visualType: "vr_iot"
  },
  {
    id: "y2016",
    audio: "audio/y2016.mp3",
    year: "2016–2019",
    shortYear: "2017",
    era: "Algoritmos, IA y 5G",
    accentLight: "#9d0006",
    accentDark: "#fb4934",
    title: "Deep Learning y Redes 5G",
    summary:
      "El aprendizaje profundo logra avances históricos y los algoritmos personalizan la información a escala masiva.",
    pillars: {
      sociedad: "Más de la mitad del mundo en línea; nacen leyes de privacidad como GDPR.",
      informacion: "El reto pasa de encontrar datos a verificar su veracidad ante algoritmos.",
      tecnologia: "Deep Learning, arquitectura Transformer (2017), asistentes de voz y 5G."
    },
    alcances: [
      { label: "2016", text: "AlphaGo demuestra el avance del aprendizaje profundo." },
      { label: "2017", text: "Se publica la arquitectura Transformer, base de la IA actual." },
      { label: "2018–19", text: "Entra en vigor el GDPR y arrancan las primeras redes 5G." }
    ],
    beneficio: "Impulsó diagnósticos, traducciones y conectividad de ultra baja latencia.",
    metric: { value: "4.100 M", label: "Más del 50% de la humanidad conectada" },
    visualType: "ai_algo"
  },
  {
    id: "y2020",
    audio: "audio/y2020.mp3",
    year: "2020–2021",
    shortYear: "2020",
    era: "Hiperdigitalización",
    accentLight: "#b57614",
    accentDark: "#fabd2f",
    title: "Teletrabajo y Educación Virtual",
    summary:
      "La pandemia acelera años de transformación digital y convierte a Internet en infraestructura esencial.",
    pillars: {
      sociedad: "Trabajo remoto y clases virtuales se vuelven cotidianos; urge cerrar la brecha digital.",
      informacion: "Videoconferencias, aulas virtuales e intercambio científico inmediato.",
      tecnologia: "Plataformas LMS, videoconferencia masiva, telemedicina y banca digital."
    },
    alcances: [
      { label: "Educación", text: "Universidades y escuelas sostienen la formación en línea." },
      { label: "Trabajo", text: "El teletrabajo y los equipos híbridos se consolidan." },
      { label: "Salud", text: "Auge de la telemedicina y colaboración científica global." }
    ],
    beneficio: "Mantuvo activas la educación, la salud y la economía pese al distanciamiento.",
    metric: { value: "4.900 M", label: "Usuarios en 2021 (+40% tráfico global)" },
    visualType: "hyperdigital"
  },
  {
    id: "y2022",
    audio: "audio/y2022.mp3",
    year: "2022–2023",
    shortYear: "2022",
    era: "IA Generativa",
    accentLight: "#076678",
    accentDark: "#83a598",
    title: "Explosión de la IA Generativa",
    summary:
      "Los modelos generativos permiten dialogar en lenguaje natural para co-crear texto, código, audio e imágenes.",
    pillars: {
      sociedad: "Transforma el desarrollo profesional, la educación y la ética tecnológica.",
      informacion: "Se pasa de buscar enlaces a sintetizar y generar conocimiento asistido.",
      tecnologia: "Grandes Modelos de Lenguaje (LLM) y copilotos de programación."
    },
    alcances: [
      { label: "2022", text: "ChatGPT alcanza 100 M de usuarios en dos meses." },
      { label: "2023", text: "Copilotos de IA se integran en oficinas, aulas y software." },
      { label: "Ética", text: "Debate global sobre derechos de autor y uso responsable." }
    ],
    beneficio: "Potenció la productividad, el aprendizaje personalizado y la creatividad humana.",
    metric: { value: "5.350 M", label: "Usuarios en la ola de inteligencia aumentada" },
    visualType: "genai"
  },
  {
    id: "y2024",
    audio: "audio/y2024.mp3",
    year: "2024–Actualidad",
    shortYear: "Hoy",
    era: "Sociedad Digital Inteligente",
    accentLight: "#b57614",
    accentDark: "#fabd2f",
    title: "Agentes de IA y Futuro Digital",
    summary:
      "Hoy convergen agentes multimodales, Internet satelital y HTTP/3 en una sociedad digital global.",
    pillars: {
      sociedad: "Ciudadanía digital enfocada en inclusión, pensamiento crítico y sostenibilidad.",
      informacion: "Información multimodal procesada de forma inteligente y segura.",
      tecnologia: "Agentes de IA, Internet satelital, HTTP/3 y computación espacial."
    },
    alcances: [
      { label: "Agentes IA", text: "Sistemas multimodales que asisten y automatizan tareas complejas." },
      { label: "Satelital", text: "Conectividad de baja órbita llevando red a zonas rurales." },
      { label: "Desafío", text: "Innovación equilibrada con ética, privacidad y sostenibilidad." }
    ],
    beneficio: "Integra a más del 68% de la humanidad en un ecosistema digital más rápido y conectado.",
    metric: { value: "5.500+ M", label: "Personas en la Sociedad Digital actual" },
    visualType: "future"
  }
];
