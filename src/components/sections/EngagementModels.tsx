import { Check } from "lucide-react";
import { Badge, Card, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { engagementModels } from "@/content/home";

export function EngagementModels({ className }: { className?: string }) {
  return (
    <Section labelledBy="engage-title" className={className ?? "border-t border-line"} id="engagement">
      <SectionHeading
        id="engage-title"
        eyebrow="How we work together"
        title="Start small. Keep improving."
        description="Start with an audit or a single project. Once your product is stable, a monthly plan keeps it that way."
      />
      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {engagementModels.map((model, i) => (
          <Reveal as="li" key={model.title} delay={i * 0.08} className="h-full">
            <Card className="flex h-full flex-col">
              <Badge tone={i === 2 ? "accent" : "neutral"}>{model.bestFor}</Badge>
              <h3 className="mt-6 text-xl font-semibold text-fg">{model.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{model.description}</p>
              <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                {model.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-muted">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-fg" />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
