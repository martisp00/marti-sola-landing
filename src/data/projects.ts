/**
 * Lista de proyectos que aparecen en la sección "Proyectos".
 *
 * Para añadir uno nuevo, copia un bloque y cambia los campos:
 * - type: "github" | "doc" | "sheet" | "slides" | "pdf"
 * - url: enlace que se abre al pulsar "Abrir"
 * - embedUrl (opcional): enlace de vista previa incrustable.
 *   Para Google Drive usa: https://drive.google.com/file/d/<ID>/preview
 *   (el archivo debe estar compartido como "Cualquier persona con el enlace").
 */
export type ProjectType = "github" | "doc" | "sheet" | "slides" | "pdf";

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  description: string;
  date: string;
  tags: string[];
  url: string;
  embedUrl?: string;
  /** Enlace opcional a la app publicada (muestra un botón "Abrir app"). */
  demoUrl?: string;
  /**
   * Opcional. Si el proyecto quedó a medias o no salió bien, pon "inacabado" o "fallido":
   * aparecerá en la sección pequeña "Inacabados o fallidos" en vez de en la principal.
   */
  status?: "inacabado" | "fallido";
}

export const projects: Project[] = [
  {
    id: "hotel-bookings-analysis",
    title: "Análisis de cancelaciones hoteleras",
    type: "github",
    description:
      "Proyecto en grupo para detectar qué reservas de hotel tienen más riesgo de cancelarse y cuánto dinero está en juego. Con una tasa de cancelación del 37,4 % y unos 15 M€ de ingresos en riesgo, un modelo Gradient Boosting (AUC 0,91) anticipa las reservas de alto riesgo y un clustering K-Means identifica cuatro perfiles de cliente para diseñar estrategias de retención. Incluye una presentación ejecutiva con recomendaciones de negocio.",
    date: "2026",
    tags: ["Python", "scikit-learn", "K-Means", "Plotly"],
    url: "https://github.com/martisp00/hotel-bookings-analysis",
  },
  {
    id: "open-meteo",
    title: "Weather Analytics Engineering",
    type: "github",
    description:
      "Proyecto en grupo de Analytics Engineering: pipeline completo que extrae datos de meteorología y calidad del aire de ocho ciudades europeas desde la API de Open-Meteo, los modela con dbt sobre DuckDB (staging, intermediate y marts, con tests y control de frescura) y los presenta en un dashboard de Streamlit. Responde a qué ciudades son mejores para vivir combinando confort y calidad del aire.",
    date: "2026",
    tags: ["Python", "dbt", "DuckDB", "Streamlit"],
    url: "https://github.com/martisp00/open-meteo",
  },
  {
    id: "pokemon-combat-simulator",
    title: "Pokémon Combat Simulator",
    type: "github",
    description:
      "Proyecto en grupo de Python para el IE MBADS: app en Streamlit que simula combates Pokémon con datos en directo de la PokeAPI. Permite elegir dos Pokémon y sus movimientos, comparar estadísticas con gráficos interactivos y seguir el combate y la vida en cada turno, teniendo en cuenta la efectividad de tipos. Me encargué del diseño del dashboard: selección de Pokémon, sprites, selección de movimientos y maquetación.",
    date: "2026",
    tags: ["Python", "Streamlit", "Pandas", "Plotly", "API"],
    url: "https://github.com/martisp00/pokemon-combat-simulator",
    demoUrl: "https://pokemon-combat-simulator-group-3.streamlit.app/",
  },
  {
    id: "realtimes-sbt",
    title: "Subtítulos en tiempo real para streams",
    type: "github",
    description:
      "Prototipo de subtítulos en directo para streams de Twitch, Kick y YouTube. Una app en Python captura el audio y lo transcribe con Whisper cada segundo, un servidor en Node.js reenvía el texto por WebSockets y una extensión de navegador lo muestra encima del vídeo.",
    date: "2026",
    tags: ["Python", "Whisper", "WebSockets", "JavaScript"],
    url: "https://github.com/martisp00/realtimes-sbt",
    status: "inacabado",
  },
  {
    id: "sportbar-app",
    title: "Sportbar App",
    type: "github",
    description:
      "Aplicación web para encontrar bares donde ver eventos deportivos. Incluye un mapa interactivo con filtros, una página por bar y un panel para que cada bar gestione su información y publique sus eventos.",
    date: "2026",
    tags: ["Next.js", "TypeScript", "Supabase", "Leaflet"],
    url: "https://github.com/martisp00/sportbar-app",
    status: "inacabado",
  },
];
