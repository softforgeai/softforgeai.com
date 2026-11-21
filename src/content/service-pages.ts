/**
 * SEO content for the individual service landing pages (/services/[slug]).
 *
 * Each page targets one search intent. Keep titles under ~60 characters and
 * descriptions under ~155 so they aren't truncated in search results.
 * Keyed by the service `id` in ./services.ts.
 */

export type ServicePageSeo = {
  slug: string;
  /** <title> — the primary keyword phrase goes first. */
  seoTitle: string;
  seoDescription: string;
  /** Page H1. Plain language, includes the keyword. */
  heading: string;
  intro: string;
  faqs: { question: string; answer: string }[];
};

export const servicePages: Record<string, ServicePageSeo> = {
  "prototype-to-production": {
    slug: "prototype-to-production",
    seoTitle: "Make Your Lovable, Bolt or Cursor App Production-Ready",
    seoDescription:
      "We audit, secure, test, and deploy apps built with Lovable, Bolt, Cursor, Replit, and v0, so your AI-built prototype survives real users.",
    heading: "Turn your AI-built prototype into production-ready software.",
    intro:
      "You built something real with Lovable, Bolt, Cursor, Replit, or v0. Now it needs to handle real users, real data, and real money. We find what will break, fix it in priority order, and hand you a codebase with tests, monitoring, and a deploy pipeline you own.",
    faqs: [
      {
        question: "Which AI app builders do you work with?",
        answer:
          "Lovable, Bolt.new, Cursor, Replit, v0, Windsurf, and Claude Code projects, plus anything built on common stacks like React, Next.js, Supabase, Firebase, Node.js, and Python.",
      },
      {
        question: "What does the production-readiness audit cover?",
        answer:
          "Security (authentication, database access rules, exposed keys, input validation), reliability (error handling, tests, backups), performance (queries, page speed), and operations (deployment, monitoring, logging). You get a scored report with every issue ranked by risk and effort.",
      },
      {
        question: "Do you rewrite the app from scratch?",
        answer:
          "Rarely. Most AI-built apps have a usable foundation. We fix the risky parts first and refactor the rest step by step, so you keep shipping while we harden it.",
      },
      {
        question: "Can I keep using Lovable or Cursor afterwards?",
        answer:
          "Yes. We set up a clean repository, tests, and CI so that changes from AI tools are checked automatically before they reach production.",
      },
      {
        question: "How long does it take?",
        answer:
          "The audit takes a few days. Fixing the critical issues usually takes one to three weeks, depending on the size of the app.",
      },
      {
        question: "What happens after the fixes?",
        answer:
          "You can take it from there, or move to a monthly maintenance plan where we monitor the app, keep it updated, and build new features.",
      },
    ],
  },
  "finish-and-scale": {
    slug: "finish-and-scale",
    seoTitle: "Finish & Scale Your Stalled AI-Built Software Project",
    seoDescription:
      "Stuck at 80%? We take over unfinished apps built with AI tools, freelancers, or agencies, finish the features, and scale them to production.",
    heading: "Finish your stalled software project and get it ready to scale.",
    intro:
      "Started a product with Lovable, Cursor, a freelancer, or an agency, and it never quite got finished? We take over the codebase, tell you honestly what's left, finish it, and ship it to production-grade quality, with weekly demos so you always know where things stand.",
    faqs: [
      {
        question: "Can you take over a project someone else started?",
        answer:
          "Yes. That's the core of this service. We start with a technical assessment of the existing code, keep what's solid, and fix or replace what isn't. Most projects don't need a rewrite.",
      },
      {
        question: "Why do AI-built projects get stuck?",
        answer:
          "AI tools are excellent at the first 80%. As the codebase grows, they lose context, reintroduce old bugs, and make changes that break other features. Without tests and clear structure, every new feature gets slower and riskier. We add that structure, then finish the work.",
      },
      {
        question: "How do I know how much work is left?",
        answer:
          "The assessment gives you a written list of what's working, what's broken, and what's missing, with an estimate for each, so you can decide what to ship first.",
      },
      {
        question: "Can you make the app handle more users?",
        answer:
          "Yes. We find the real bottlenecks, usually database queries, missing indexes, slow external calls, or work that should run in background jobs, and fix them before they become outages.",
      },
      {
        question: "I'm not technical. Will I understand what's happening?",
        answer:
          "Yes. You get plain-English weekly updates and a demo of working software. No jargon and no surprises.",
      },
    ],
  },
  "custom-software": {
    slug: "custom-software-development",
    seoTitle: "AI-Accelerated Custom Software & SaaS Development",
    seoDescription:
      "Custom web apps, SaaS products, and MVPs built fast with AI-assisted engineering, with tests, CI/CD, and production-grade code you own.",
    heading: "Custom software built fast with AI, held to production standards.",
    intro:
      "AI-assisted engineering lets us deliver in weeks what used to take months. Engineering review, typed code, automated tests, and CI/CD make sure what we ship is secure and maintainable, and fully yours.",
    faqs: [
      {
        question: "What does AI-accelerated development mean?",
        answer:
          "We use AI coding tools to write and refactor code faster, while engineers design the architecture, review every change, and write tests. You get the speed of AI without the fragility of unreviewed AI code.",
      },
      {
        question: "How long does it take to build an MVP?",
        answer:
          "A focused MVP typically takes three to six weeks. We help cut scope to what's needed to learn from real users, then iterate.",
      },
      {
        question: "Who owns the code?",
        answer:
          "You do. It lives in your repository and runs in your cloud accounts, with documentation so any engineer can pick it up.",
      },
      {
        question: "Which tech stack do you use?",
        answer:
          "Usually TypeScript, Next.js, Node.js or Python, and PostgreSQL on AWS, Google Cloud, or Vercel. We'll fit an existing stack where it makes sense.",
      },
      {
        question: "How do you price projects?",
        answer:
          "Most projects start with a short paid scoping phase that produces a fixed-scope plan and quote. Ongoing work can move to a monthly plan.",
      },
    ],
  },
  "ai-agents": {
    slug: "ai-agents-automation",
    seoTitle: "Custom AI Agent Development & Business Automation",
    seoDescription:
      "Custom AI agents for support, documents, and workflows, built around your business with evaluation tests, guardrails, and human review.",
    heading: "Custom AI agents, built around how your business works.",
    intro:
      "Off-the-shelf chatbots don't know your business. We build agents that use your data, follow your rules, and connect to your tools, then test them like any other production software.",
    faqs: [
      {
        question: "How is this different from a chatbot plugin?",
        answer:
          "Plugins answer generic questions. We build agents for a specific job in your business, connected to your systems, with evaluation tests that measure accuracy before and after every change.",
      },
      {
        question: "Will the AI make mistakes with our customers?",
        answer:
          "We design for that. Agents answer only from approved sources, cite them, and pass low-confidence or sensitive cases to a person. We test against real examples before launch and monitor quality afterwards.",
      },
      {
        question: "Which tools can you integrate with?",
        answer:
          "Most tools with an API: HubSpot, Salesforce, Zendesk, Intercom, Google Workspace, Microsoft 365, Slack, Airtable, Stripe, and custom databases.",
      },
      {
        question: "What about AI costs?",
        answer:
          "We track cost per conversation or document, pick the right model for each step, and cache where possible, so costs are predictable.",
      },
    ],
  },
  maintenance: {
    slug: "software-maintenance",
    seoTitle: "Software Maintenance & Ongoing Development Plans",
    seoDescription:
      "Monthly software maintenance and development: monitoring, bug fixes, security updates, and new features for your web app or SaaS product.",
    heading: "Monthly maintenance and development for your product.",
    intro:
      "Keep your app healthy and improving without hiring a full-time team. We monitor it, fix what breaks, keep it secure, and ship new features every month.",
    faqs: [
      {
        question: "What's included in a monthly plan?",
        answer:
          "Uptime and error monitoring, incident response, dependency and security updates, bug fixes, an agreed amount of feature development, and a monthly report on what changed.",
      },
      {
        question: "Can you maintain an app you didn't build?",
        answer:
          "Yes. We start with a short audit to understand the codebase and flag risks, then take over day-to-day maintenance.",
      },
      {
        question: "Is there a long-term contract?",
        answer: "No. Plans run month to month.",
      },
    ],
  },
};

export function serviceIdForSlug(slug: string): string | undefined {
  return Object.keys(servicePages).find((id) => servicePages[id].slug === slug);
}

export function servicePath(id: string): string {
  const page = servicePages[id];
  return page ? `/services/${page.slug}` : `/services#${id}`;
}
