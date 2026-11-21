import type { LucideIcon } from "lucide-react";
import { Bot, Code, LifeBuoy, ShieldCheck, TrendingUp } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Primary service categories (used on the homepage)                         */
/* -------------------------------------------------------------------------- */

export type ServiceCategory = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  offerings: string[];
  href: string;
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: "prototype-to-production",
    title: "AI Prototype to Production",
    description:
      "Built your app with Lovable, Bolt, Cursor, Replit, or v0? We audit, fix, and harden it so it survives real users, real data, and real traffic.",
    icon: ShieldCheck,
    href: "/services/prototype-to-production",
    offerings: [
      "Production-readiness audit",
      "Security & data-access fixes",
      "Automated tests & CI/CD",
      "Database & performance fixes",
      "Monitoring, logging & backups",
      "Deployment you control",
    ],
  },
  {
    id: "finish-and-scale",
    title: "Finish & Scale Stalled Products",
    description:
      "Started a product with AI tools, a freelancer, or an agency, and it's stuck? We take over, finish the features, and get it ready to scale.",
    icon: TrendingUp,
    href: "/services/finish-and-scale",
    offerings: [
      "Codebase takeover & assessment",
      "Finish half-built features",
      "Fix the bugs AI tools keep reintroducing",
      "Scale architecture & database",
      "Launch to real customers",
      "Clear roadmap & weekly demos",
    ],
  },
  {
    id: "custom-software",
    title: "AI-Accelerated Software Development",
    description:
      "Custom web apps, SaaS products, and MVPs built quickly with AI-assisted engineering, and held to production standards from day one.",
    icon: Code,
    href: "/services/custom-software-development",
    offerings: [
      "Custom web applications",
      "SaaS & MVP development",
      "Backend & API engineering",
      "Integrations with your tools",
      "Typed code, tests & code review",
      "Cloud deployment",
    ],
  },
  {
    id: "ai-agents",
    title: "AI Agents & Automation",
    description:
      "AI agents and workflows designed around your business: support, documents, lead handling, and internal knowledge, with guardrails and human review.",
    icon: Bot,
    href: "/services/ai-agents-automation",
    offerings: [
      "AI agents & agentic workflows",
      "Support & knowledge assistants (RAG)",
      "Document processing & extraction",
      "CRM & workflow automation",
      "Evaluation & guardrails",
      "Cost & usage monitoring",
    ],
  },
  {
    id: "maintenance",
    title: "Ongoing Development & Maintenance",
    description:
      "A monthly engineering partner for your product: fixes, updates, monitoring, and new features, without hiring a full-time team.",
    icon: LifeBuoy,
    href: "/services/software-maintenance",
    offerings: [
      "Monitoring & incident response",
      "Bug fixes & dependency updates",
      "Security patches",
      "New features each month",
      "Performance & cost reviews",
      "Direct access to your engineer",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Detailed services (used on /services and /services/[slug])                */
/* -------------------------------------------------------------------------- */

export type ServiceDetail = {
  id: string;
  eyebrow: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  problems: string[];
  capabilities: string[];
  useCases: { title: string; description: string }[];
};

export const services: ServiceDetail[] = [
  {
    id: "prototype-to-production",
    eyebrow: "01 — AI Prototype to Production",
    title: "You built it with AI. We make it production-ready.",
    icon: ShieldCheck,
    summary:
      "AI app builders get you to a working demo fast. Real users bring security holes, slow pages, lost data, and bugs nobody can trace. We find what will break, fix it in priority order, and leave you with tests, monitoring, and a deploy pipeline you own.",
    problems: [
      "Database rules or API keys that expose user data",
      "The app breaks or slows down as users arrive",
      "Every change breaks something else, and there are no tests",
      "No error tracking, backups, or way to roll back",
      "The code is too tangled for the AI tool, or a new developer, to keep extending",
    ],
    capabilities: [
      "Production-readiness audit with a scored report",
      "Authentication, authorization & row-level security fixes",
      "Secrets management & input validation",
      "Automated tests on critical user flows",
      "CI/CD with preview environments",
      "Database schema, indexing & query fixes",
      "Error tracking, logging, uptime & backups",
      "Refactoring for maintainability",
    ],
    useCases: [
      {
        title: "Pre-launch hardening",
        description:
          "Your MVP works in demos and you're about to invite real users or investors. We close the security and reliability gaps first.",
      },
      {
        title: "Post-launch rescue",
        description:
          "Users are reporting bugs, the app is slow, or something leaked. We stabilise it fast, then fix the root causes.",
      },
      {
        title: "Hand-off from AI tools",
        description:
          "The AI builder has hit its limits. We move the code to a clean repository and a proper workflow your team can keep building on.",
      },
    ],
  },
  {
    id: "finish-and-scale",
    eyebrow: "02 — Finish & Scale Stalled Products",
    title: "Your product is 80% done. We finish it.",
    icon: TrendingUp,
    summary:
      "Many CEOs and founders now start products themselves with AI tools, or with a freelancer or agency, and get stuck: the last features never land, every fix breaks something else, or the app can't handle growth. We take over the codebase, stabilise it, finish what's missing, and ship it to production, with a clear plan and weekly demos.",
    problems: [
      "The project has been \"almost done\" for months",
      "AI tools go in circles and break working features",
      "The original developer or agency has disappeared",
      "The app slows down or fails as users and data grow",
      "You can't tell how much work is really left",
    ],
    capabilities: [
      "Codebase takeover & technical assessment",
      "Honest estimate of what's left",
      "Finishing incomplete features",
      "Refactoring tangled code safely",
      "Scaling database, background jobs & caching",
      "Payments, email & third-party integrations",
      "Tests, CI/CD & monitoring",
      "Launch support",
    ],
    useCases: [
      {
        title: "CEO-built prototype",
        description:
          "You built the first version yourself with AI tools to prove the idea. We turn it into a product your customers can rely on.",
      },
      {
        title: "Abandoned agency project",
        description:
          "Your developer or agency left a half-finished codebase. We assess it, keep what's good, and get it shipped.",
      },
      {
        title: "Scaling past the first users",
        description:
          "It worked for 50 users but not 5,000. We fix the bottlenecks so growth doesn't take the app down.",
      },
    ],
  },
  {
    id: "custom-software",
    eyebrow: "03 — AI-Accelerated Software Development",
    title: "Faster builds. Production standards.",
    icon: Code,
    summary:
      "We use AI-assisted engineering to deliver custom software in a fraction of the traditional time, while engineering review, typed code, automated tests, and CI/CD keep it maintainable long after launch.",
    problems: [
      "Critical processes run on spreadsheets and manual hand-offs",
      "A product idea needs to reach users quickly without piling up technical debt",
      "Existing tools don't integrate with each other",
      "No in-house team to design and build the product",
    ],
    capabilities: [
      "Custom web applications",
      "SaaS & MVP development",
      "Multi-tenant architecture, auth & billing",
      "Backend & API engineering",
      "Integrations (CRM, payments, email, internal tools)",
      "Cloud deployment (AWS, GCP, Vercel)",
    ],
    useCases: [
      {
        title: "Founder MVPs",
        description:
          "A focused first version in front of real users in weeks, on foundations that won't need a rewrite.",
      },
      {
        title: "Internal operations platforms",
        description:
          "Replace spreadsheets with one application for leads, scheduling, approvals, reporting, or inventory.",
      },
      {
        title: "Customer portals",
        description: "A secure place for your customers to manage accounts, orders, documents, and support.",
      },
    ],
  },
  {
    id: "ai-agents",
    eyebrow: "04 — AI Agents & Automation",
    title: "AI agents built around your business.",
    icon: Bot,
    summary:
      "We design AI agents and automated workflows for the specific way your business operates, connected to your data and tools. Every agent ships with evaluation tests, guardrails, cost controls, and a clear path to a human.",
    problems: [
      "Teams spend hours on repetitive, text-heavy work",
      "Support questions are answered again and again",
      "Knowledge is scattered across documents, tickets, and inboxes",
      "AI pilots that work in a demo but not in production",
    ],
    capabilities: [
      "AI agents & agentic workflows",
      "Retrieval-augmented generation (RAG) with citations",
      "Document intelligence & data extraction",
      "CRM, helpdesk & workflow integrations",
      "Evaluation suites & guardrails",
      "Usage, cost & quality monitoring",
    ],
    useCases: [
      {
        title: "Support agent",
        description:
          "Answers customers from your approved docs with sources, and hands edge cases to your team with full context.",
      },
      {
        title: "Document processing",
        description:
          "Extract structured data from invoices, contracts, or forms, validate it, and push it into your systems.",
      },
      {
        title: "Internal knowledge assistant",
        description: "A secure assistant that answers staff questions from your company documents.",
      },
    ],
  },
  {
    id: "maintenance",
    eyebrow: "05 — Ongoing Development & Maintenance",
    title: "Your product, kept healthy and improving.",
    icon: LifeBuoy,
    summary:
      "Software is never finished. Our monthly plans cover monitoring, fixes, security updates, and a set amount of new feature work, so your product keeps improving without a full-time hire.",
    problems: [
      "No one is watching when the app goes down",
      "Dependencies and security patches fall behind",
      "Small bugs pile up and frustrate users",
      "Feature requests wait because there is no developer",
    ],
    capabilities: [
      "Uptime & error monitoring",
      "Incident response",
      "Dependency & security updates",
      "Bug fixes",
      "Monthly feature development",
      "Performance & cloud cost reviews",
      "Monthly report on what changed",
    ],
    useCases: [
      {
        title: "After a rescue",
        description: "Keep a newly hardened app stable while you grow, with someone accountable for it.",
      },
      {
        title: "Fractional engineering team",
        description: "An experienced engineer on call for your product, for less than the cost of a hire.",
      },
      {
        title: "Inherited codebase",
        description: "Take over maintenance of an app whose original developer or agency has moved on.",
      },
    ],
  },
];
