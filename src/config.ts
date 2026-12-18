export const site = {
  name: "Gatoco",
  url: "https://gatoco.github.io",
  title: "Gatoco · Software, datos y un servidor propio",
  description:
    "Portafolio de Gatoco: aplicaciones web, datos e inteligencia artificial, alojadas en un servidor casero.",
  github: "https://github.com/Gatoco",
  email: "gatoco2011@gmail.com",

  headline: ["Construyo software", "y lo corro en mi", "propio servidor."],
  intro:
    "Desarrollo aplicaciones web, herramientas de datos y sistemas con IA. Las alojo yo mismo en un ThinkPad T420, así que también me toca lo que pasa debajo: contenedores, redes, respaldos y qué hacer cuando algo falla.",

  // Panel "bitácora" del héroe.
  facts: [
    ["host", "t420"],
    ["equipo", "ThinkPad T420"],
    ["sistema", "Artix Linux · runit"],
    ["servicios", "Docker · Tailscale"],
    ["respaldos", "diarios, a la nube"],
  ],

  projects: [
    {
      name: "FactorUno",
      blurb:
        "Mantenedor de Calificaciones Tributarias (nuam). Backend en FastAPI y frontend en React, con demo en línea.",
      tags: ["Python", "FastAPI", "React"],
      code: "https://github.com/Gatoco/FactorUno",
      demo: "https://factoruno.t420.dev",
      featured: true,
    },
    {
      name: "mediadev-monitor",
      blurb:
        "Framework abierto para monitorear varios sitios WordPress desde un solo panel: disponibilidad, versiones, Site Health y actividad. Lo usa MediaDev.CL con 28 sitios.",
      tags: ["PHP", "WordPress"],
      code: "https://github.com/Gatoco/mediadev-monitor",
      demo: "https://mediadev.cl",
    },
    {
      name: "mnemos-mcp",
      blurb:
        "Servidor MCP de RAG que indexa bóvedas de Obsidian con embeddings locales y responde citando la fuente exacta.",
      tags: ["Python", "Qdrant", "Ollama"],
      code: "https://github.com/Gatoco/mnemos-mcp",
    },
    {
      name: "practicas-agentes",
      blurb:
        "Mi entorno de desarrollo asistido por IA: subagentes, servidores MCP, skills y memoria persistente.",
      tags: ["JavaScript", "MCP"],
      code: "https://github.com/Gatoco/practicas-agentes",
    },
    {
      name: "reproductor-morris",
      blurb:
        "Reproductor de música local para Android, hecho con Kotlin y Compose. Abierto, sin red y sin rastreo.",
      tags: ["Kotlin", "Compose"],
      code: "https://github.com/Gatoco/reproductor-morris",
    },
    {
      name: "aegis-fraud-detector",
      blurb:
        "Detección de transacciones fraudulentas: ingeniería de variables, manejo de clases desbalanceadas e interpretabilidad del modelo.",
      tags: ["Python", "Machine learning"],
      code: "https://github.com/Gatoco/aegis-fraud-detector",
    },
  ],

  stack: [
    { title: "Backend", items: ["Python", "FastAPI", "Django", "PHP"] },
    { title: "Frontend y móvil", items: ["React", "TypeScript", "Kotlin", "Compose"] },
    { title: "Datos e IA", items: ["scikit-learn", "RAG", "Qdrant", "Ollama", "R"] },
    { title: "Infraestructura", items: ["Docker", "Linux", "Tailscale", "runit"] },
  ],

  server: {
    title: "Un ThinkPad de 2011 hace de servidor.",
    text: [
      "Mis proyectos no viven en un hosting aparte: corren en un ThinkPad T420 que uso a la vez como servidor y como equipo de trabajo. Cada servicio va en su propio contenedor, el acceso de administración pasa por una red privada y hay respaldos diarios.",
      "Es una forma barata de aprender lo que normalmente se esconde detrás de un panel: redes, permisos, monitoreo, memoria y qué hacer cuando algo falla a las tres de la mañana.",
    ],
    runs: [
      "Sitios web y APIs de mis proyectos",
      "Un reproductor de música autoalojado",
      "Un asistente personal de IA con su memoria",
      "Herramientas de monitoreo y de análisis de datos",
    ],
  },
};
