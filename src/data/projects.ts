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
];
