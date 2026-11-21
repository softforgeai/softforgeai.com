import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Guides: Taking AI-Built Software to Production",
  description:
    "Practical guides for founders: making Lovable, Bolt, and Cursor apps production-ready, security checklists, and finishing stalled software projects.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="Taking AI-built software to production."
        description="Practical, no-hype guides for founders and teams who built fast with AI and now need it to be secure, reliable, and ready to scale."
      />
      <Container className="py-20 md:py-28">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => (
            <Reveal as="li" key={g.slug} delay={i * 0.06} className="h-full">
              <Link
                href={`/guides/${g.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/60 p-7 transition-colors duration-300 hover:border-line-strong hover:bg-surface"
              >
                <p className="font-mono text-xs text-subtle">{g.readingMinutes} min read</p>
                <h2 className="mt-4 text-lg font-semibold text-fg">{g.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{g.description}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                  Read the guide
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
      <FinalCta
        title="Want an expert to look at your app?"
        description="Send us a link or a short description. We'll reply with honest thoughts on what it needs."
      />
    </>
  );
}
