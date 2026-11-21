import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FaqSection } from "@/components/sections/FaqSection";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/content/services";
import { serviceIdForSlug, servicePages, servicePath } from "@/content/service-pages";
import { breadcrumbSchema, serviceSchema } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return services.filter((s) => servicePages[s.id]).map((s) => ({ slug: servicePages[s.id].slug }));
}

function resolve(slug: string) {
  const id = serviceIdForSlug(slug);
  const service = services.find((s) => s.id === id);
  return service && id ? { service, seo: servicePages[id] } : undefined;
}

export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const match = resolve(slug);
  if (!match) return {};
  return pageMetadata({
    title: match.seo.seoTitle,
    description: match.seo.seoDescription,
    path: servicePath(match.service.id),
  });
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const match = resolve(slug);
  if (!match) notFound();
  const { service, seo } = match;
  const name = service.eyebrow.replace(/^\d+\s—\s/, "");
  const path = servicePath(service.id);
  const related = services.filter((s) => s.id !== service.id && servicePages[s.id]);

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name, path },
          ]),
        ]}
      />

      <PageHeader eyebrow={name} title={seo.heading} description={seo.intro}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${service.id}`} size="lg" arrow>
            Book a free consultation
          </ButtonLink>
          <ButtonLink href="#engagement" size="lg" variant="secondary">
            How we work together
          </ButtonLink>
        </div>
      </PageHeader>

      <Section labelledBy="fit-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="fit-title" eyebrow="Is this for you?" title={service.title} />
            <p className="mt-5 leading-relaxed text-muted">{service.summary}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <Reveal>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-6">
                <h3 className="text-sm font-medium text-fg">Problems we solve</h3>
                <ul className="mt-4 space-y-3">
                  {service.problems.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent-2" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-6">
                <h3 className="text-sm font-medium text-fg">What we deliver</h3>
                <ul className="mt-4 space-y-3">
                  {service.capabilities.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-fg" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section labelledBy="uses-title" className="border-t border-line">
        <SectionHeading id="uses-title" eyebrow="Example use cases" title="What this looks like in practice." />
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {service.useCases.map((u, i) => (
            <Reveal as="li" key={u.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-line bg-surface/60 p-6 sm:p-8">
                <h3 className="font-semibold text-fg">{u.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{u.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <EngagementModels />

      <FaqSection faqs={seo.faqs} />

      <Section labelledBy="related-title" className="border-t border-line">
        <h2 id="related-title" className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
          Related services
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {related.map((s) => (
            <li key={s.id}>
              <Link
                href={servicePath(s.id)}
                className="inline-flex rounded-full border border-line px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg"
              >
                {s.eyebrow.replace(/^\d+\s—\s/, "")}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta
        title="Not sure where to start?"
        description="Send us a link to your app or a short description of your idea. We'll reply with honest thoughts on what it needs to be production-ready."
      />
    </>
  );
}
