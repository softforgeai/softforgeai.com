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
    slug: "leadforge",
    title: "LeadForge: a multi-tenant CRM, built to production standards",
    industry: "AI-Accelerated Development",
    isDemo: true,
    status: "live",
    summary:
      "A CRM for small service businesses: Kanban pipeline, contacts, follow-ups, a website lead form, team roles, in-app support tickets and a staff admin panel. Built with AI-accelerated engineering, with the security and tests most AI-built apps skip.",
    problem:
      "Small agencies, clinics and contractors track leads in spreadsheets and lose follow-ups. AI app builders can produce a CRM like this in an afternoon, but they typically ship it with database rules anyone can read, roles enforced only in the UI, open public forms, and no tests. That's fine for a demo and dangerous with real customer data.",
    solution:
      "We built LeadForge the way we build for clients. Security lives in Postgres itself: row-level security on every table, workspace isolation enforced by foreign keys, column-level permissions, and locked-down database functions. The public lead form is validated, spam-trapped and rate limited. A staff-only admin panel covers platform analytics, every organization, a user directory, the support inbox and an audit log. Staff can \"log in as\" a customer to reproduce an issue, but only with a stated reason, a 60-minute expiry, a banner on every page and an audit trail. Every guarantee is backed by automated tests that run in CI on each change, and the README maps each common AI-builder gap to the code and test that handles it.",
    technologies: [
      "Next.js 16",
      "TypeScript",
      "Supabase / PostgreSQL",
      "Row-level security",
      "Zod",
      "Vitest",
      "Playwright",
      "GitHub Actions",
      "Netlify",
    ],
    impact: [
      "23 security tests against the live database prove one company can never see another's data",
      "96 database policy checks and 45 unit tests run on every change in CI",
      "16 end-to-end browser tests on desktop and mobile pass against the live site",
      "Audited, time-limited \"log in as\" support access instead of shared passwords",
      "Live demo with a one-click login and realistic sample data",
    ],
    liveUrl: "https://crm.softforgeai.com",
    repoUrl: "https://github.com/softforgeai/leadForgeCRM",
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
