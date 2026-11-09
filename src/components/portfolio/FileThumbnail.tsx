import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { fileMeta } from "./file-meta";

/** Drive-style page preview drawn with CSS, one layout per file type. */
export function FileThumbnail({ project, large = false }: { project: Project; large?: boolean }) {
  const meta = fileMeta[project.type];

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-start justify-center overflow-hidden bg-muted",
        large ? "px-10 pt-10" : "px-6 pt-6",
      )}
    >
      <div
        className={cn(
          "w-full rounded-t-md bg-paper shadow-card transition-transform duration-500 group-hover:-translate-y-1",
          large ? "min-h-[22rem] p-8" : "min-h-[10rem] p-4",
        )}
      >
        {project.type === "github" && <CodePage project={project} />}
        {project.type === "doc" && <DocPage project={project} />}
        {project.type === "pdf" && <PdfPage project={project} />}
        {project.type === "sheet" && <SheetPage />}
        {project.type === "slides" && <SlidePage project={project} />}
      </div>
      <span className={cn("absolute bottom-0 left-0 h-1 w-full", meta.bg)} />
    </div>
  );
}

function Lines({ widths }: { widths: string[] }) {
  return (
    <div className="space-y-1.5">
      {widths.map((w, i) => (
        <div key={i} className="h-1.5 rounded-full bg-border" style={{ width: w }} />
      ))}
    </div>
  );
}

function DocPage({ project }: { project: Project }) {
  return (
    <div className="space-y-3">
      <p className="font-display text-sm leading-tight text-foreground">{project.title}</p>
      <Lines widths={["100%", "92%", "96%", "70%"]} />
      <Lines widths={["98%", "88%", "60%"]} />
    </div>
  );
}

function PdfPage({ project }: { project: Project }) {
  return (
    <div className="space-y-3">
      <p className="font-mono text-[0.55rem] uppercase tracking-widest text-file-pdf">Trabajo final</p>
      <p className="font-display text-sm leading-tight text-foreground">{project.title}</p>
      <div className="flex h-10 items-end gap-1">
        {[40, 65, 50, 85, 70, 95].map((h, i) => (
          <div key={i} className="flex-1 rounded-sm bg-primary/70" style={{ height: `${h}%` }} />
        ))}
      </div>
      <Lines widths={["100%", "84%"]} />
    </div>
  );
}

function SheetPage() {
  return (
    <div className="grid grid-cols-4 gap-px overflow-hidden rounded-sm bg-border">
      {Array.from({ length: 28 }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-3.5 bg-paper",
            i < 4 && "bg-file-sheet/20",
            i % 4 === 0 && i >= 4 && "bg-muted",
          )}
        />
      ))}
    </div>
  );
}

function SlidePage({ project }: { project: Project }) {
  return (
    <div className="flex h-28 flex-col justify-between rounded-sm bg-ink p-3">
      <span className="h-1 w-8 rounded-full bg-file-slides" />
      <p className="font-display text-sm leading-tight text-ink-foreground">{project.title}</p>
    </div>
  );
}

function CodePage({ project }: { project: Project }) {
  const slug = project.id.replace(/-/g, "_");
  return (
    <div className="space-y-1 font-mono text-[0.6rem] leading-relaxed">
      <p className="text-muted-foreground"># {project.title}</p>
      <p>
        <span className="text-accent">import</span> <span className="text-foreground">pandas as pd</span>
      </p>
      <p>
        <span className="text-accent">from</span> <span className="text-foreground">sklearn</span>{" "}
        <span className="text-accent">import</span> <span className="text-foreground">model</span>
      </p>
      <p className="text-foreground">
        df = pd.read_csv(<span className="text-primary">"{slug}.csv"</span>)
      </p>
      <Lines widths={["70%", "55%"]} />
    </div>
  );
}
