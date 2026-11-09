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
}

export const projects: Project[] = [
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
    id: "churn-prediction",
    title: "Predicción de churn de clientes",
    type: "github",
    description:
      "Modelo de clasificación para anticipar la baja de clientes en una compañía de telecomunicaciones. Incluye EDA, ingeniería de variables y comparación de modelos (Random Forest, XGBoost).",
    date: "2025",
    tags: ["Python", "scikit-learn", "XGBoost"],
    url: "https://github.com/",
  },
  {
    id: "tfm",
    title: "TFM · Análisis de sentimiento en reseñas",
    type: "pdf",
    description:
      "Trabajo de Fin de Máster: clasificación de opiniones de clientes con NLP y transformers para extraer insights accionables de negocio.",
    date: "2025",
    tags: ["NLP", "Transformers", "Business"],
    url: "https://drive.google.com/",
  },
  {
    id: "sales-dashboard",
    title: "Dashboard de ventas retail",
    type: "sheet",
    description:
      "Modelo de datos y cuadro de mando con KPIs de ventas, márgenes y estacionalidad por tienda y categoría.",
    date: "2024",
    tags: ["Power BI", "SQL", "KPIs"],
    url: "https://drive.google.com/",
  },
  {
    id: "customer-segmentation",
    title: "Segmentación de clientes con clustering",
    type: "github",
    description:
      "Segmentación RFM y K-Means sobre datos transaccionales para diseñar campañas de marketing personalizadas.",
    date: "2024",
    tags: ["Python", "K-Means", "Marketing"],
    url: "https://github.com/",
  },
  {
    id: "market-report",
    title: "Informe: el e-commerce en España",
    type: "doc",
    description:
      "Análisis del mercado de comercio electrónico combinando fuentes públicas, tendencias de consumo y recomendaciones estratégicas.",
    date: "2023",
    tags: ["Estrategia", "Mercado", "ADE"],
    url: "https://drive.google.com/",
  },
  {
    id: "data-storytelling",
    title: "Data storytelling para negocio",
    type: "slides",
    description:
      "Presentación sobre cómo convertir análisis complejos en historias claras para la toma de decisiones.",
    date: "2025",
    tags: ["Comunicación", "Visualización"],
    url: "https://drive.google.com/",
  },
];
