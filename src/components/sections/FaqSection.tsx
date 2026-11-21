import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/structured-data";

/** FAQ list plus matching FAQPage structured data. */
export function FaqSection({
  faqs,
  title = "Common questions.",
  id = "faq",
}: {
  faqs: { question: string; answer: string }[];
  title?: string;
  id?: string;
}) {
  return (
    <Section id={id} labelledBy={`${id}-title`} className="border-t border-line">
      <JsonLd data={faqSchema(faqs)} />
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id={`${id}-title`} eyebrow="FAQ" title={title} />
        </div>
        <dl className="divide-y divide-line border-y border-line lg:col-span-8">
          {faqs.map((f) => (
            <div key={f.question} className="py-6">
              <dt>
                <h3 className="font-semibold text-fg">{f.question}</h3>
              </dt>
              <dd className="mt-2.5 leading-relaxed text-muted">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
