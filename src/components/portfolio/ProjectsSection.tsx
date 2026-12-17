import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project, type ProjectType } from "@/data/projects";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { FileThumbnail } from "./FileThumbnail";
import { fileMeta } from "./file-meta";

type Filter = "all" | "code" | "docs";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "code", label: "GitHub" },
  { id: "docs", label: "Documentos" },
];

function matches(type: ProjectType, filter: Filter) {
  if (filter === "all") return true;
  return filter === "code" ? type === "github" : type !== "github";
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<Project | null>(null);
  const visible = projects.filter((p) => !p.status && matches(p.type, filter));
  const sideProjects = projects.filter((p) => p.status);

  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-24 md:px-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">02 — Proyectos</p>
          <h2 className="mt-3 font-display text-5xl leading-none md:text-6xl">
            Mi unidad de <em className="text-primary">trabajo</em>
          </h2>
        </div>
        <div className="flex gap-1 rounded-full border bg-paper p-1" role="tablist">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm transition-colors",
                filter === f.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => {
          const meta = fileMeta[p.type];
          const Icon = meta.icon;
          return (
            <article
              key={p.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border bg-paper text-left shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lift"
            >
              <button
                type="button"
                onClick={() => setOpen(p)}
                className="absolute inset-0 z-10 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="sr-only">Abrir {p.title}</span>
              </button>
              <div className="h-44 border-b">
                <FileThumbnail project={p} />
              </div>
              <div className="flex items-center gap-3 px-4 py-3.5">
                <Icon className={cn("h-5 w-5 shrink-0", meta.text)} aria-hidden />
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium">{p.title}</h3>
                </div>
              </div>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver proyecto: ${p.title}`}
                className="relative z-20 mx-4 mb-4 mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Ver proyecto
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </article>
          );
        })}
        {visible.length === 0 && (
          <p className="col-span-full rounded-xl border border-dashed px-6 py-12 text-center text-muted-foreground">
            Próximamente.
          </p>
        )}
      </div>

      <div className="mt-16 border-t border-dashed pt-6">
        <p className="eyebrow text-muted-foreground/80">Inacabados o fallidos</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Proyectos que quedaron a medias o no salieron como esperaba. También se aprende de ellos.
        </p>
        {sideProjects.length > 0 ? (
          <ul className="mt-4 flex flex-col divide-y rounded-lg border bg-paper/60">
            {sideProjects.map((p) => {
              const meta = fileMeta[p.type];
              const Icon = meta.icon;
              return (
                <li key={p.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => setOpen(p)}
                    className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="sr-only">Abrir {p.title}</span>
                  </button>
                  <div className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-muted-foreground transition-colors group-hover:bg-muted group-hover:text-foreground">
                    <Icon className={cn("h-4 w-4 shrink-0 opacity-70", meta.text)} aria-hidden />
                    <h3 className="min-w-0 flex-1 truncate font-normal">{p.title}</h3>
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider">
                      {p.status} · {p.date}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-4 font-mono text-xs text-muted-foreground/70">Aún no hay ninguno aquí.</p>
        )}
      </div>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl gap-0 overflow-hidden rounded-2xl border bg-paper p-0">
          {open && <ProjectPreview project={open} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  const meta = fileMeta[project.type];
  const Icon = meta.icon;
  return (
    <div className="grid max-h-[85vh] overflow-y-auto md:grid-cols-[1.4fr_1fr]">
      <div className="h-80 border-b md:h-auto md:min-h-[28rem] md:border-b-0 md:border-r">
        {project.embedUrl ? (
          <iframe
            src={project.embedUrl}
            title={`Vista previa de ${project.title}`}
            className="h-full min-h-80 w-full bg-muted"
            allow="autoplay"
          />
        ) : (
          <FileThumbnail project={project} large />
        )}
      </div>
      <div className="flex flex-col gap-5 p-7">
        <div className="flex items-center gap-2">
          <Icon className={cn("h-4 w-4", meta.text)} aria-hidden />
          <span className="eyebrow">
            {meta.label} · {project.date}
            {project.status && ` · ${project.status}`}
          </span>
        </div>
        <DialogTitle asChild className="font-display text-3xl font-normal leading-tight">
          <h3>{project.title}</h3>
        </DialogTitle>
        <DialogDescription className="text-base leading-relaxed text-muted-foreground">
          {project.description}
        </DialogDescription>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full border px-3 py-1 font-mono text-xs text-muted-foreground">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Abrir app
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {project.type === "github" ? "Ver en GitHub" : "Abrir documento"}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
