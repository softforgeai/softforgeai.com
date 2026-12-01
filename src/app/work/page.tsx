import { Info } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge, Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { projects, type Project } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Work",
  description:
    "SoftForge AI showcase projects: LeadForge, a multi-tenant CRM with support tickets and a staff admin panel, built to production standards with a live demo, and a production-grade AI support agent.",
  path: "/work",
});

export default function WorkPage() {
  const hasDemos = projects.some((p) => p.isDemo);

  return (
    <>
      <PageHeader
        eyebrow="Our work"
        title="How we take software to production."
        description="Our own showcase projects, documented end to end: the problem, what we built or fixed, and how we tested, secured, and monitored it."
      >
        {hasDemos && (
          <p className="flex max-w-2xl items-start gap-3 rounded-xl border border-accent/25 bg-accent/5 p-4 text-sm leading-relaxed text-muted">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-fg" />
            <span>
              Projects marked <strong className="font-medium text-fg">Showcase project</strong> are SoftForge
              AI&apos;s own builds, not client engagements. Results are added as each project ships. Client case
              studies will be added once approved for publication.
            </span>
          </p>
        )}
      </PageHeader>

      <Container className="space-y-6 py-20 md:py-28">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <article
              id={project.slug}
              aria-labelledby={`${project.slug}-title`}
              className="scroll-mt-28 overflow-hidden rounded-3xl border border-line bg-surface/60"
            >
              <header className="flex flex-col gap-5 border-b border-line p-7 sm:p-10 md:flex-row md:items-end md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, "0")}</span>
                    {project.isDemo && <Badge tone="accent">Showcase project</Badge>}
                    {project.status === "in-progress" && <Badge>In progress</Badge>}
                    <Badge>{project.industry}</Badge>
                  </div>
                  <h2
                    id={`${project.slug}-title`}
                    className="mt-5 text-2xl font-semibold text-fg sm:text-3xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-muted">{project.summary}</p>
                  <ProjectLinks project={project} />
                </div>
              </header>

              <div className="grid md:grid-cols-2">
                <div className="border-b border-line p-7 sm:p-10 md:border-b-0 md:border-r">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">Problem</h3>
                  <p className="mt-3 leading-relaxed text-muted">{project.problem}</p>
                  <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-subtle">Solution</h3>
                  <p className="mt-3 leading-relaxed text-muted">{project.solution}</p>
                </div>
                <div className="p-7 sm:p-10">
                  <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">Technologies</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <li
                        key={t}
                        className="rounded-lg border border-line bg-surface-2/60 px-3 py-1.5 text-sm text-muted"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
                    {project.status === "in-progress" ? "What we'll measure" : "Results"}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {project.impact.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-fg">
                        <span
                          aria-hidden
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-2"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </Container>

      <FinalCta
        title="Let's build your success story."
        description="Have a similar challenge? We'd love to hear about it and explore how we can help."
      />
    </>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { label: "Live demo", href: project.liveUrl },
    { label: "2-min walkthrough", href: project.videoUrl },
    { label: "Source code", href: project.repoUrl },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));
  if (links.length === 0) return null;
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-fg transition-colors hover:border-fg/30"
          >
            {l.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
