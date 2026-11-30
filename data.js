/**
 * Datos de la Línea de Tiempo Interactiva — Grupo 4 (2000 – Actualidad)
 * Tema: La evolución de la sociedad de la Información:
 *       la sociedad postindustrial a la sociedad digital,
 *       la información en el tiempo y la revolución informática.
 */

window.TIMELINE_EVENTS = [
  {
    id: "y2000",
    year: "2000–2003",
    shortYear: "2000",
    era: "De la Web inicial al conocimiento abierto",
    accent: "#38bdf8",
    title: "Banda Ancha y Masificación de Internet",
    subtitle: "Del legado de ARPANET y HTTP al acceso global del siglo XXI",
    visualType: "knowledge",
    summary:
      "Heredando los cimientos de la revolución informática (ARPANET, HTML, el protocolo HTTP y la World Wide Web), el inicio del siglo XXI marca el paso de la sociedad postindustrial a la sociedad de la información: llega la banda ancha, los buscadores organizan el saber y nace Wikipedia (2001).",
    pillars: {
      sociedad:
        "Internet deja de ser exclusivo de corporaciones, gobiernos y universidades para integrarse en hogares y pequeñas empresas.",
      informacion:
        "La información se consulta al instante y comienza a construirse de forma colaborativa y abierta a escala mundial.",
      tecnologia:
        "Expansión de banda ancha (ADSL/cable), Wi-Fi doméstico, protocolo HTTP/1.1, Google y enciclopedias colaborativas."
    },
    highlights: [
      { label: "2000", text: "Consolidación de la banda ancha y expansión del comercio electrónico." },
      { label: "2001", text: "Nace Wikipedia: el conocimiento se vuelve abierto y participativo." },
      { label: "2003", text: "Surgen LinkedIn y Skype, impulsando redes profesionales y comunicación por Internet." }
    ],
    metric: { value: "361 M → 778 M", label: "Usuarios de Internet entre 2000 y 2003" }
  },
  {
    id: "y2004",
    year: "2004–2006",
    shortYear: "2004",
    era: "Web 2.0 y Multimedia",
    accent: "#818cf8",
    title: "La Web 2.0 y las Redes Sociales",
    subtitle: "El usuario pasa de solo consumir páginas web a crear contenido",
    visualType: "social",
    summary:
      "La Web evoluciona de documentos estáticos en HTML a plataformas dinámicas y participativas. Con Facebook (2004), YouTube (2005) y Twitter (2006), la información se vuelve social, multimedia y en tiempo real.",
    pillars: {
      sociedad:
        "Nacen las comunidades digitales globales y el usuario 'prosumidor' que produce, comparte y debate información.",
      informacion:
        "El formato multimedia (video, audio, imagen y texto interactivo) reemplaza la lectura pasiva tradicional.",
      tecnologia:
        "Web dinámica (AJAX), streaming de video masivo, blogs y plataformas colaborativas nacidas en entornos universitarios."
    },
    highlights: [
      { label: "2004", text: "Nace Facebook en un campus universitario, conectando estudiantes y luego al mundo." },
      { label: "2005", text: "YouTube revoluciona la transferencia y difusión de video por Internet." },
      { label: "2006", text: "Twitter inaugura el flujo informativo inmediato en tiempo real." }
    ],
    metric: { value: "1.100 M", label: "Personas conectadas al inicio de la era social" }
  },
  {
    id: "y2007",
    year: "2007–2008",
    shortYear: "2007",
    era: "Revolución Móvil",
    accent: "#2dd4bf",
    title: "Smartphones e Internet en el Bolsillo",
    subtitle: "La informática sale del escritorio y se vuelve ubicua",
    visualType: "mobile",
    summary:
      "El lanzamiento del iPhone (2007) y Android (2008), junto a las tiendas de aplicaciones y las redes 3G, convierte al teléfono en un ordenador personal portátil. La sociedad digital comienza a vivir conectada las 24 horas.",
    pillars: {
      sociedad:
        "Cambia radicalmente la vida cotidiana: comunicación instantánea, mapas y acceso al conocimiento desde cualquier lugar.",
      informacion:
        "Información inmediata, geolocalizada y consumida mediante aplicaciones móviles especializadas.",
      tecnologia:
        "Pantallas táctiles, sistemas operativos móviles, ecosistemas de apps y redes celulares 3G."
    },
    highlights: [
      { label: "2007", text: "Apple presenta el primer iPhone integrando telefonía, multimedia y web móvil." },
      { label: "2008", text: "Lanzamiento de Android, App Store y Google Play: explosión del software móvil." },
      { label: "Impacto", text: "Los ordenadores pasan de ocupar habitaciones en los años 50 a caber en la mano." }
    ],
    metric: { value: "1.570 M", label: "Usuarios conectados; despega el tráfico móvil" }
  },
  {
    id: "y2009",
    year: "2009–2011",
    shortYear: "2010",
    era: "Computación en la Nube y Big Data",
    accent: "#60a5fa",
    title: "Cloud Computing, 4G y Economía de Datos",
    subtitle: "La información migra a centros de datos globales accesibles bajo demanda",
    visualType: "cloud",
    summary:
      "La transferencia de datos por Internet alcanza escala masiva con la computación en la nube y las redes 4G LTE. Empresas, universidades y profesionales almacenan, colaboran y analizan enormes volúmenes de datos (Big Data) sin depender de un solo equipo.",
    pillars: {
      sociedad:
        "Pequeñas empresas y profesionales compiten en el mercado global gracias a herramientas accesibles en la nube.",
      informacion:
        "Los datos digitales crecen exponencialmente y se convierten en el recurso central para la toma de decisiones.",
      tecnologia:
        "Servicios Cloud (AWS, Azure, Google Cloud), redes 4G LTE, mensajería móvil (WhatsApp) y estándar HTML5."
    },
    highlights: [
      { label: "2009", text: "Nace WhatsApp y comienza el despliegue comercial de redes 4G LTE." },
      { label: "2010", text: "Adopción empresarial masiva del almacenamiento y software en la nube (SaaS)." },
      { label: "2011", text: "El Big Data impulsa la analítica avanzada en ciencia, comercio y salud." }
    ],
    metric: { value: "2.200 M", label: "Casi un tercio de la población mundial conectada" }
  },
  {
    id: "y2012",
    year: "2012–2015",
    shortYear: "2013",
    era: "Internet de las Cosas y Entornos Inmersivos",
    accent: "#c084fc",
    title: "Objetos Conectados y Economía Digital",
    subtitle: "De conectar personas a conectar sensores, industrias y espacios virtuales",
    visualType: "vr_iot",
    summary:
      "Internet se extiende a relojes inteligentes, hogares, vehículos y sensores industriales (IoT). Al mismo tiempo, se consolidan el comercio digital, las plataformas colaborativas y el renacimiento de la Realidad Virtual y Aumentada.",
    pillars: {
      sociedad:
        "Nuevos modelos de trabajo, consumo y movilidad basados en plataformas digitales e hiperconectividad.",
      informacion:
        "Datos capturados de forma continua por sensores físicos y presentados en interfaces interactivas y multimedia.",
      tecnologia:
        "Internet de las Cosas (IoT), wearables, pagos electrónicos, HTTPS generalizado y visores VR/AR modernos."
    },
    highlights: [
      { label: "2012–2014", text: "Renacimiento de la Realidad Virtual moderna y gráficos 3D en la Web." },
      { label: "2013–2015", text: "Expansión del IoT: domótica, relojes inteligentes y automatización conectada." },
      { label: "Seguridad", text: "Masificación de HTTPS para proteger la transferencia de datos en Internet." }
    ],
    metric: { value: "3.200 M", label: "Usuarios en línea + miles de millones de sensores IoT" }
  },
  {
    id: "y2016",
    year: "2016–2019",
    shortYear: "2017",
    era: "Algoritmos, Deep Learning y 5G",
    accent: "#f472b6",
    title: "Inteligencia Artificial Aplicada y 5G",
    subtitle: "La sociedad algorítmica y los nuevos debates éticos de la información",
    visualType: "ai_algo",
    summary:
      "El aprendizaje profundo alcanza hitos clave como AlphaGo (2016) y la arquitectura Transformer (2017). Llegan las primeras redes 5G, mientras la sociedad debate la privacidad de datos, el impacto de los algoritmos y la desinformación.",
    pillars: {
      sociedad:
        "Más de la mitad de la humanidad está en línea; surgen leyes de privacidad digital (GDPR) y educación mediática.",
      informacion:
        "Los algoritmos personalizan el acceso a la información: el reto pasa de encontrar datos a verificar su veracidad.",
      tecnologia:
        "Deep Learning, arquitectura Transformer (2017), asistentes de voz inteligentes y despliegue inicial de 5G."
    },
    highlights: [
      { label: "2016", text: "AlphaGo marca un hito histórico en inteligencia artificial y aprendizaje profundo." },
      { label: "2017", text: "Publicación de la arquitectura Transformer, base de los modelos de lenguaje actuales." },
      { label: "2018–2019", text: "Regulación de protección de datos (GDPR) y primeras redes comerciales 5G." }
    ],
    metric: { value: "4.100 M", label: "Más del 50% de la población mundial conectada" }
  },
  {
    id: "y2020",
    year: "2020–2021",
    shortYear: "2020",
    era: "Hiperdigitalización Global",
    accent: "#fb923c",
    title: "Teletrabajo, Educación Virtual y Telemedicina",
    subtitle: "La sociedad digital se convierte en infraestructura esencial",
    visualType: "hyperdigital",
    summary:
      "La pandemia de COVID-19 acelera una década de transformación digital en pocos meses. Universidades, empresas, hospitales y comercios operan en línea, confirmando que Internet es vital para la continuidad social.",
    pillars: {
      sociedad:
        "Consolidación del trabajo remoto y la educación virtual; se vuelve urgente cerrar la brecha digital.",
      informacion:
        "Colaboración en tiempo real mediante videoconferencia, aulas virtuales e intercambio científico global.",
      tecnologia:
        "Plataformas de videoconferencia, entornos educativos (LMS), banca digital, telemedicina y ciberseguridad."
    },
    highlights: [
      { label: "Educación", text: "Universidades y escuelas sostienen la enseñanza a distancia a través de la red." },
      { label: "Trabajo", text: "El teletrabajo y los equipos híbridos se establecen como estándar profesional." },
      { label: "Salud", text: "Auge de la telemedicina y cooperación científica internacional en línea." }
    ],
    metric: { value: "4.900 M", label: "Usuarios en 2021; el tráfico web creció ~40% en un año" }
  },
  {
    id: "y2022",
    year: "2022–2023",
    shortYear: "2022",
    era: "IA Generativa",
    accent: "#34d399",
    title: "Explosión de la IA Generativa",
    subtitle: "De buscar información a co-crear texto, código y multimedia",
    visualType: "genai",
    summary:
      "La llegada masiva de modelos generativos (ChatGPT, generación de imágenes y asistentes de código) transforma el desarrollo profesional e intelectual: la informática ahora comprende lenguaje natural y colabora en tareas creativas.",
    pillars: {
      sociedad:
        "Redefinición de profesiones, productividad académica y debate ético sobre autoría y uso responsable.",
      informacion:
        "Se evoluciona de consultar enlaces a sintetizar, razonar y generar conocimiento asistido por IA.",
      tecnologia:
        "Grandes Modelos de Lenguaje (LLM), IA generativa multimodal y copilotos de desarrollo de software."
    },
    highlights: [
      { label: "2022", text: "ChatGPT alcanza 100 millones de usuarios en dos meses, récord de adopción." },
      { label: "2023", text: "Integración de asistentes de IA en programación, educación y productividad diaria." },
      { label: "Ética", text: "Avance de marcos internacionales para una inteligencia artificial segura y transparente." }
    ],
    metric: { value: "5.350 M", label: "Personas conectadas en la nueva ola de inteligencia aumentada" }
  },
  {
    id: "y2024",
    year: "2024–Actualidad",
    shortYear: "Hoy",
    era: "Sociedad Digital Inteligente",
    accent: "#facc15",
    title: "Agentes de IA, Conectividad Global y Futuro Digital",
    subtitle: "La culminación actual de la transición hacia la sociedad digital",
    visualType: "future",
    summary:
      "Hoy vivimos en una sociedad digital plenamente consolidada donde convergen agentes de IA multimodales, computación espacial, Internet satelital de baja órbita y protocolos modernos como HTTP/3, con el desafío de la inclusión y la sostenibilidad.",
    pillars: {
      sociedad:
        "Sociedad hiperconectada e inteligente enfocada en ciudadanía digital, pensamiento crítico y sostenibilidad.",
      informacion:
        "Información multimodal (texto, voz, imagen y datos en tiempo real) procesada de forma inteligente y segura.",
      tecnologia:
        "Agentes autónomos de IA, computación espacial, Internet satelital, HTTP/3 (QUIC) y computación cuántica."
    },
    highlights: [
      { label: "IA Multimodal", text: "Sistemas que integran texto, audio, imagen y automatización asistida." },
      { label: "Conectividad", text: "Internet satelital amplía el acceso hacia comunidades rurales y remotas." },
      { label: "Desafío", text: "Equilibrar innovación tecnológica con ética, privacidad y sostenibilidad." }
    ],
    metric: { value: "5.500+ M", label: "Más del 68% de la humanidad vive en la Sociedad Digital" }
  }
];
