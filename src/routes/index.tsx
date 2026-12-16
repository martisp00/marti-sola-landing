import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";

// Cambia aquí tus enlaces de contacto.
const LINKEDIN_URL = "https://www.linkedin.com/in/martisolap/";
const GITHUB_URL = "https://github.com/martisp00";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Martí Solà — Digital Data Service Graduate" },
      {
        name: "description",
        content:
          "Portfolio de Martí Solà: graduado en ADE con máster en Big Data & Data Science. Perfil analítico con visión humana.",
      },
      { property: "og:title", content: "Martí Solà — Digital Data Service Graduate" },
      {
        property: "og:description",
        content: "Perfil analítico con visión humana. Proyectos de datos, análisis y negocio.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#contacto", label: "Contacto" },
];

function Index() {
  return (
    <div className="min-h-screen">
      {/* Cabecera */}
      <header className="relative overflow-hidden">
        <div className="bg-data-grid pointer-events-none absolute inset-0" aria-hidden />
        <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
          <span className="font-display text-2xl">M·S</span>
          <ul className="flex gap-6 text-sm text-muted-foreground">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20">
          <p className="eyebrow animate-rise">Digital Data Service Graduate</p>
          <h1
            className="animate-rise mt-5 font-display text-5xl leading-[0.95] tracking-tight md:text-7xl"
            style={{ animationDelay: "80ms" }}
          >
            Martí Solà
          </h1>
          <div
            className="animate-rise mt-8 flex max-w-xl items-start gap-4"
            style={{ animationDelay: "180ms" }}
          >
            <span className="mt-3.5 h-px w-12 shrink-0 bg-accent" />
            <p className="font-display text-2xl italic leading-snug text-primary md:text-3xl">
              “Perfil analítico con visión humana.”
            </p>
          </div>
        </div>
      </header>

      <main>
        {/* Sobre mí */}
        <section id="sobre-mi" className="border-y bg-paper">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1fr_2fr] md:px-10">
            <div>
              <h2 className="eyebrow">01 — Sobre mí</h2>
              <dl className="mt-8 space-y-5 font-mono text-sm">
                <div>
                  <dt className="text-muted-foreground">Grado</dt>
                  <dd>Administración y Dirección de Empresas</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Máster</dt>
                  <dd>Big Data &amp; Data Science</dd>
                </div>
              </dl>
            </div>
            <div className="space-y-6">
              <p className="font-display text-3xl leading-snug md:text-4xl">
                Me muevo entre dos mundos: el de los <em className="text-primary">números</em> y el
                de las <em className="text-accent">personas</em> que hay detrás de ellos.
              </p>
              <p className="text-justify text-lg leading-relaxed text-muted-foreground hyphens-auto">
                Soy graduado en Administración y Dirección de Empresas y cursé un máster en Big Data
                &amp; Data Science. Esa combinación me permite entender cómo funciona un negocio y,
                al mismo tiempo, tener las herramientas técnicas para medirlo, modelarlo y mejorarlo.
                Me interesa transformar datos en decisiones claras: limpiar, analizar y construir
                modelos, pero sobre todo saber contar qué significan y por qué importan. Creo que el
                mejor análisis es el que cualquier persona del equipo puede entender y usar.
              </p>
            </div>
          </div>
        </section>

        <ProjectsSection />

        {/* Contacto */}
        <section id="contacto" className="bg-ink text-ink-foreground">
          <div className="mx-auto max-w-6xl px-6 py-24 md:px-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-foreground/60">
              03 — Contacto
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-5xl leading-tight md:text-7xl">
              Contáctame a través de<span className="text-accent">…</span>
            </h2>
            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              <ContactLink href={LINKEDIN_URL} label="LinkedIn" handle="Martí Solà" icon={Linkedin} />
              <ContactLink href={GITHUB_URL} label="GitHub" handle="Repositorios y código" icon={Github} />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink text-ink-foreground">
        <div className="mx-auto flex max-w-6xl justify-between border-t border-ink-foreground/15 px-6 py-6 font-mono text-xs text-ink-foreground/50 md:px-10">
          <span>© {new Date().getFullYear()} Martí Solà</span>
          <span>Data · Negocio · Personas</span>
        </div>
      </footer>
    </div>
  );
}

function ContactLink({
  href,
  label,
  handle,
  icon: Icon,
}: {
  href: string;
  label: string;
  handle: string;
  icon: typeof Github;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-5 rounded-2xl border border-ink-foreground/15 p-6 transition-colors hover:border-accent hover:bg-ink-foreground/5"
    >
      <Icon className="h-7 w-7" />
      <div className="flex-1">
        <p className="font-display text-3xl">{label}</p>
        <p className="text-sm text-ink-foreground/60">{handle}</p>
      </div>
      <ArrowUpRight className="h-6 w-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
    </a>
  );
}
