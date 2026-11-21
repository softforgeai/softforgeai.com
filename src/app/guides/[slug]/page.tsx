import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { FaqSection } from "@/components/sections/FaqSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { getGuide, guides } from "@/content/guides";
import { services } from "@/content/services";
import { servicePath } from "@/content/service-pages";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata(props: PageProps<"/guides/[slug]">) {
  const { slug } = await props.params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const meta = pageMetadata({ title: guide.title, description: guide.description, path: `/guides/${guide.slug}` });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: guide.published,
      modifiedTime: guide.updated,
    },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function GuidePage(props: PageProps<"/guides/[slug]">) {
  const { slug } = await props.params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  const service = services.find((s) => s.id === guide.relatedService);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({ ...guide, path }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: guide.title, path },
          ]),
        ]}
      />
      <article aria-labelledby="page-title">
        <header className="relative overflow-hidden border-b border-line">
          <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-fade-b" />
          <Container className="pb-16 pt-16 md:pb-20 md:pt-24">
            <div className="max-w-3xl">
              <nav aria-label="Breadcrumb" className="text-sm text-subtle">
                <Link href="/guides" className="hover:text-fg">
                  Guides
                </Link>
              </nav>
              <h1
                id="page-title"
                className="mt-5 text-4xl font-semibold leading-[1.05] text-fg sm:text-5xl"
              >
                {guide.title}
              </h1>
              <p className="mt-6 text-sm text-subtle">
                Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> ·{" "}
                {guide.readingMinutes} min read · SoftForge AI
              </p>
            </div>
          </Container>
        </header>

        <Container className="py-16 md:py-20">
          <div className="max-w-3xl">
            <section
              aria-label="Short answer"
              className="rounded-2xl border border-accent/25 bg-accent/5 p-6 sm:p-8"
            >
              <Eyebrow>Short answer</Eyebrow>
              <p className="mt-4 text-lg leading-relaxed text-fg">{guide.answer}</p>
            </section>

            {guide.sections.map((s) => (
              <section key={s.heading} className="mt-14">
                <h2 className="text-2xl font-semibold text-fg sm:text-3xl">{s.heading}</h2>
                {s.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)} className="mt-5 text-lg leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mt-6 space-y-3.5">
                    {s.bullets.map((b) => (
                      <li key={b.slice(0, 40)} className="flex items-start gap-3 leading-relaxed text-muted">
                        <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent-fg" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {service && (
              <aside className="mt-16 rounded-2xl border border-line-strong bg-surface p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">Need a hand?</p>
                <p className="mt-3 text-xl font-semibold text-fg">{service.title}</p>
                <p className="mt-3 leading-relaxed text-muted">{service.summary}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href={`/contact?service=${service.id}`} arrow>
                    Book a free call
                  </ButtonLink>
                  <ButtonLink href={servicePath(service.id)} variant="secondary">
                    About this service
                  </ButtonLink>
                </div>
              </aside>
            )}
          </div>
        </Container>
      </article>

      <FaqSection faqs={guide.faqs} />
      <FinalCta />
    </>
  );
}
