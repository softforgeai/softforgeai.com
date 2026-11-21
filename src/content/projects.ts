/**
 * Portfolio entries.
 *
 * IMPORTANT: entries with `isDemo: true` are SoftForge AI's own showcase
 * projects, not client engagements, and must stay labelled as such. Their
 * `impact` lines are goals until the project ships; replace them with measured
 * results (test coverage, audit score, load times) once they're real.
 * Add `liveUrl` / `videoUrl` / `repoUrl` as soon as each one is deployed.
 */

export type Project = {
  slug: string;
  title: string;
  industry: string;
  isDemo: boolean;
  /** "in-progress" shows a badge until the project is deployed. */
  status: "in-progress" | "live";
  summary: string;
  problem: string;
  solution: string;
  technologies: string[];
  impact: string[];
  liveUrl?: string;
  videoUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "leadforge-rescue",
    title: "LeadForge: an AI-built CRM, taken to production",
    industry: "Prototype to Production",
    isDemo: true,
    status: "in-progress",
    summary:
      "A lead-management app generated with an AI app builder, then audited and hardened. A before-and-after case study of what we fix.",
    problem:
      "AI app builders produce working demos quickly, but the result typically ships with open database rules, keys exposed in the browser, no input validation, no tests, slow queries, and no monitoring. That's fine for a demo and dangerous with real customer data.",
    solution:
      "We generated a lead capture and nurturing CRM with an AI app builder exactly as a founder would, then ran our production-readiness audit on it. We fixed authentication and row-level security, moved secrets server-side, added validation and rate limiting, fixed the schema and slow queries, wrote end-to-end tests for critical flows, and set up CI/CD, error tracking, and backups.",
    technologies: ["Next.js", "TypeScript", "Supabase / PostgreSQL", "Playwright", "GitHub Actions", "Sentry", "Vercel"],
    impact: [
      "Documented before/after audit score",
      "Critical security issues closed, with proof",
      "Automated tests on every critical user flow",
    ],
  },
  {
    slug: "support-agent",
    title: "Relay: a production-grade AI support agent",
    industry: "AI Agents",
    isDemo: true,
    status: "in-progress",
    summary:
      "A support agent that answers from a company's own docs with citations, escalates to a human, and is measured by an evaluation suite on every change.",
    problem:
      "Most AI support bots are demos: they make up answers, can't say \"I don't know\", have no cost controls, and nobody can tell whether a prompt change made them better or worse.",
    solution:
      "An embeddable chat agent grounded in a business's help docs using retrieval-augmented generation. It cites its sources, refuses out-of-scope questions, and hands off to a human with the full conversation. An admin dashboard shows conversations, cost per conversation, and escalation rate. An evaluation suite runs in CI and blocks changes that reduce answer accuracy.",
    technologies: ["Next.js", "TypeScript", "Claude API", "PostgreSQL + pgvector", "Evaluation suite in CI", "Vercel"],
    impact: [
      "Answers grounded in approved sources, with citations",
      "Measured accuracy on a fixed test set",
      "Cost per conversation tracked",
    ],
  },
];
