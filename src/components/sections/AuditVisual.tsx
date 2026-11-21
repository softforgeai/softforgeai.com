import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Hero visual: an illustrative production-readiness audit report for an
 * AI-built app, showing before/after scores and fixed findings. This is what
 * SoftForge AI delivers, at a glance. Labelled as an example, not a client result.
 * Bars animate in with CSS only; animations are disabled for reduced-motion users.
 */

const categories = [
  { name: "Security", before: 2, after: 9 },
  { name: "Reliability", before: 3, after: 9 },
  { name: "Performance", before: 4, after: 9 },
  { name: "Operations", before: 2, after: 10 },
];

const findings: { severity: "Critical" | "High" | "Medium"; text: string }[] = [
  { severity: "Critical", text: "Any signed-in user can read every customer record" },
  { severity: "Critical", text: "Private API key shipped to the browser" },
  { severity: "High", text: "No tests on sign-up or checkout" },
  { severity: "Medium", text: "No error tracking, alerts, or backups" },
];

const severityStyle = {
  Critical: "border-red-500/30 bg-red-500/10 text-red-400 light:text-red-600",
  High: "border-amber-500/30 bg-amber-500/10 text-amber-400 light:text-amber-600",
  Medium: "border-line-strong bg-surface-2 text-muted",
};

export function AuditVisual() {
  return (
    <figure className="relative">
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[2rem] opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(40% 40% at 50% 50%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 70%)",
        }}
      />
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface/80 shadow-2xl shadow-black/20 backdrop-blur-sm">
        {/* Window bar */}
        <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <span className="min-w-0 truncate font-mono text-[0.7rem] text-subtle">production-audit / your-ai-built-app</span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[0.7rem] text-muted">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-emerald-400" aria-hidden />
            example
          </span>
        </div>

        <div className="space-y-6 p-5 sm:p-7">
          {/* Score */}
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">Production readiness</p>
            <div className="mt-3 flex items-end gap-4 sm:gap-6">
              <div>
                <p className="text-xs text-muted">Before</p>
                <p className="mt-1 font-semibold leading-none text-red-400 light:text-red-600">
                  <span className="text-4xl sm:text-5xl">3.2</span>
                  <span className="text-base text-subtle">/10</span>
                </p>
              </div>
              <span aria-hidden className="mb-2 h-px flex-1 bg-gradient-to-r from-red-500/40 to-emerald-400/60" />
              <div className="text-right">
                <p className="text-xs text-muted">After</p>
                <p className="mt-1 font-semibold leading-none text-emerald-400 light:text-emerald-600">
                  <span className="text-4xl sm:text-5xl">9.4</span>
                  <span className="text-base text-subtle">/10</span>
                </p>
              </div>
            </div>
          </div>

          {/* Category bars */}
          <dl className="space-y-3">
            {categories.map((c, i) => (
              <div key={c.name} className="grid grid-cols-[5.75rem_1fr_auto] items-center gap-3 sm:grid-cols-[6.5rem_1fr_auto]">
                <dt className="text-sm text-muted">{c.name}</dt>
                <dd className="relative h-2 overflow-hidden rounded-full bg-surface-2">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-red-500/35"
                    style={{ width: `${c.before * 10}%` }}
                  />
                  <span
                    className="absolute inset-y-0 left-0 origin-left animate-bar-grow rounded-full bg-gradient-to-r from-accent to-accent-2"
                    style={{ width: `${c.after * 10}%`, animationDelay: `${0.3 + i * 0.12}s` }}
                  />
                </dd>
                <dd className="font-mono text-xs tabular-nums text-subtle">
                  {c.before} → <span className="text-fg">{c.after}</span>
                </dd>
              </div>
            ))}
          </dl>

          {/* Findings */}
          <div className="border-t border-line pt-5">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-subtle">Findings</p>
            <ul className="mt-3 space-y-2.5">
              {findings.map((f) => (
                <li key={f.text} className="flex items-start gap-3 text-sm">
                  <span
                    className={cn(
                      "mt-px w-[4.5rem] shrink-0 rounded-md border px-1.5 py-0.5 text-center font-mono text-[0.65rem] uppercase tracking-wider",
                      severityStyle[f.severity],
                    )}
                  >
                    {f.severity}
                  </span>
                  <span className="min-w-0 flex-1 text-muted">{f.text}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-emerald-400 light:text-emerald-600">
                    <Check aria-hidden className="size-3.5" />
                    Fixed
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-subtle">
        Illustrative example of a SoftForge AI production-readiness audit.
      </figcaption>
    </figure>
  );
}
