import { FileSpreadsheet, FileText, FileType, Github, Presentation, type LucideIcon } from "lucide-react";
import type { ProjectType } from "@/data/projects";

export const fileMeta: Record<
  ProjectType,
  { label: string; icon: LucideIcon; text: string; bg: string }
> = {
  github: { label: "Repositorio", icon: Github, text: "text-file-code", bg: "bg-file-code" },
  doc: { label: "Documento", icon: FileText, text: "text-file-doc", bg: "bg-file-doc" },
  sheet: { label: "Hoja de cálculo", icon: FileSpreadsheet, text: "text-file-sheet", bg: "bg-file-sheet" },
  slides: { label: "Presentación", icon: Presentation, text: "text-file-slides", bg: "bg-file-slides" },
  pdf: { label: "PDF", icon: FileType, text: "text-file-pdf", bg: "bg-file-pdf" },
};
