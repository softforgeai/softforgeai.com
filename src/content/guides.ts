/**
 * Guides: long-form answers to the questions our buyers search for and ask
 * AI assistants. Each guide opens with a short, self-contained answer
 * (`answer`) so search engines and AI assistants can quote it directly.
 *
 * To add a guide: append an entry, bump `updated`, and it appears on /guides,
 * in the sitemap, and in /llms.txt automatically.
 */

export type GuideSection = { heading: string; paragraphs?: string[]; bullets?: string[] };

export type Guide = {
  slug: string;
  title: string;
  description: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  readingMinutes: number;
  /** One-paragraph direct answer shown first. */
  answer: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  /** Service id from ./services.ts to promote at the end. */
  relatedService: string;
};

export const guides: Guide[] = [
  {
    slug: "production-readiness-checklist-ai-built-apps",
    title: "The Production-Readiness Checklist for AI-Built Apps",
    description:
      "A practical checklist for making apps built with Lovable, Bolt, Cursor, Replit, or v0 safe for real users: security, reliability, performance, and operations.",
    published: "2026-11-21",
    updated: "2026-11-21",
    readingMinutes: 7,
    answer:
      "An AI-built app is production-ready when it enforces data access on the server, keeps secrets out of the browser, validates every input, has automated tests on critical flows, deploys through CI with a way to roll back, tracks errors and uptime, and has tested backups. Most apps generated with AI builders work in demos but miss several of these, and the gaps usually show up only after real users and real data arrive.",
    sections: [
      {
        heading: "Why AI-built apps need a separate check",
        paragraphs: [
          "AI app builders and coding assistants optimise for something that works when you click through it. They are much less reliable at the parts you can't see in a demo: who is allowed to read which data, what happens when input is malicious, how the app behaves under load, and how you recover when something goes wrong.",
          "None of this means AI-built code is bad. It means it hasn't been checked for production yet. The checklist below is the one we use in our audits.",
        ],
      },
      {
        heading: "1. Security",
        bullets: [
          "Data access rules are enforced in the database or on the server for every table, for example Supabase row-level security (RLS) or Firebase security rules. Hiding a button in the UI is not access control.",
          "Every API route checks that the signed-in user is allowed to perform that action on that specific record.",
          "No private keys in the browser. Public keys such as the Supabase anon key are designed to be public, but service-role keys, payment secrets, and AI provider keys must stay on the server.",
          "Server-side validation on every input, even if the form already validates it.",
          "Rate limiting on sign-in, sign-up, password reset, public forms, and any endpoint that calls an AI model.",
          "Dependencies scanned for known critical vulnerabilities.",
          "HTTPS everywhere, secure cookies, and standard security headers.",
        ],
      },
      {
        heading: "2. Reliability",
        bullets: [
          "Automated end-to-end tests on the flows that make or lose money: sign-up, checkout, the core action of the product.",
          "Errors are handled. Users see a helpful message, not a blank screen, and the error is logged.",
          "Database backups run automatically, and a restore has actually been tested.",
          "Database schema changes are tracked as migrations in version control.",
        ],
      },
      {
        heading: "3. Performance",
        bullets: [
          "Indexes on the columns you filter and sort by.",
          "No N+1 query patterns (one query per item in a list).",
          "Long lists are paginated.",
          "Slow work such as emails, AI calls, and file processing runs in background jobs where possible.",
          "Core Web Vitals checked on real pages.",
        ],
      },
      {
        heading: "4. Operations",
        bullets: [
          "All code lives in Git. The AI builder is not the only copy.",
          "Continuous integration runs linting, type checks, and tests on every change.",
          "Separate preview or staging and production environments, with separate databases.",
          "Error tracking (for example Sentry) and uptime monitoring with alerts.",
          "Logs that don't contain passwords, tokens, or unnecessary personal data.",
          "A documented way to roll back a bad deploy.",
        ],
      },
      {
        heading: "5. If your app uses AI features",
        bullets: [
          "Model calls happen on the server, with a spending cap per user or account.",
          "Prompt-injection and off-topic requests are handled deliberately.",
          "A small evaluation set of real questions and expected answers is run before changes go live.",
        ],
      },
      {
        heading: "What to fix first",
        paragraphs: [
          "Start with anything that can expose user data or run up costs: access rules, exposed secrets, and rate limits. Then add tests and CI so future changes, including changes made by AI tools, can't silently break what you've fixed. Monitoring and performance come next.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is the Supabase anon key a security risk?",
        answer:
          "No, it is meant to be public. The risk is tables without row-level security, or with policies that are too permissive, because anyone holding the public key can then query them directly. The service-role key, which bypasses RLS, must never reach the browser.",
      },
      {
        question: "How long does a production-readiness audit take?",
        answer: "For a typical AI-built MVP, a few days. Fixing the critical findings usually takes one to three weeks.",
      },
    ],
    relatedService: "prototype-to-production",
  },
  {
    slug: "make-lovable-bolt-app-production-ready",
    title: "How to Make a Lovable, Bolt, or Cursor App Production-Ready",
    description:
      "Step-by-step: how to take an app built with Lovable, Bolt.new, Cursor, Replit, or v0 from working prototype to secure, tested, monitored production software.",
    published: "2026-11-21",
    updated: "2026-11-21",
    readingMinutes: 6,
    answer:
      "To make a Lovable, Bolt, or Cursor app production-ready: move the code into your own Git repository, lock down database access rules, move secrets and AI calls to the server, add validation and rate limits, write tests for critical flows, set up CI/CD with separate staging and production environments, and add error tracking, uptime monitoring, and backups. You can keep using AI tools afterwards. Tests and CI make their changes safe.",
    sections: [
      {
        heading: "Step 1: Own your code",
        paragraphs: [
          "Connect the project to a GitHub repository you control, if it isn't already. Tag the current state so you can always compare against it. From here on, every change goes through Git.",
        ],
      },
      {
        heading: "Step 2: Lock down data access",
        paragraphs: [
          "This is the most common serious issue in AI-built apps. If you use Supabase, enable row-level security on every table in exposed schemas and write policies so users can only read and change their own records. If you use Firebase, replace any test-mode rules. Then prove it: sign in as one test user and try to read another user's data.",
        ],
      },
      {
        heading: "Step 3: Move secrets and AI calls to the server",
        paragraphs: [
          "Search the front-end code and built bundle for keys. Anything that isn't designed to be public, such as payment secrets, service-role keys, or AI provider keys, moves into server-side functions with environment variables. Put a spending cap on AI calls.",
        ],
      },
      {
        heading: "Step 4: Validate input and add rate limits",
        paragraphs: [
          "Validate every request on the server with a schema library. Add rate limits to authentication, public forms, and AI endpoints so one bad actor can't take the app down or run up your bill.",
        ],
      },
      {
        heading: "Step 5: Add tests where they matter",
        paragraphs: [
          "You don't need 100% coverage. Write end-to-end tests for the handful of flows that matter most, plus a test that proves users can't access each other's data. These tests protect you from regressions, including the ones AI tools introduce.",
        ],
      },
      {
        heading: "Step 6: Set up CI/CD and environments",
        paragraphs: [
          "Run linting, type checks, and tests automatically on every pull request. Use preview deployments for review and keep staging data separate from production data.",
        ],
      },
      {
        heading: "Step 7: Monitor and back up",
        paragraphs: [
          "Add error tracking and uptime alerts so you hear about problems before customers do. Confirm database backups are running, and test a restore once.",
        ],
      },
      {
        heading: "Can I keep building with AI tools?",
        paragraphs: [
          "Yes, and you should. The difference is that changes now go through Git, get checked by tests and CI, and are deployed to staging before production. AI stays fast, and you stop paying for its mistakes in production.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need to rewrite my Lovable or Bolt app?",
        answer:
          "Usually not. Most AI-built apps have a usable foundation. Fix the risky parts first, then refactor gradually while you keep shipping.",
      },
      {
        question: "Can a non-technical founder do this alone?",
        answer:
          "Some steps, like connecting GitHub and enabling monitoring, yes. Access rules, secrets, and tests are where an experienced engineer saves the most risk and time.",
      },
    ],
    relatedService: "prototype-to-production",
  },
  {
    slug: "finish-stalled-ai-built-software-project",
    title: "Why AI-Built Software Projects Stall at 80%, and How to Finish Them",
    description:
      "Why projects built with AI tools, freelancers, or agencies get stuck before launch, the warning signs, and a practical plan to finish and scale them.",
    published: "2026-11-21",
    updated: "2026-11-21",
    readingMinutes: 6,
    answer:
      "AI-built software projects usually stall because the tools are excellent at the first 80% but lose reliability as the codebase grows: they lose context, reintroduce old bugs, and break working features, and without tests nobody notices until users do. The way out is to stop adding features, assess the codebase, add tests and structure around what works, then finish the remaining features in small, verified steps.",
    sections: [
      {
        heading: "The 80% problem",
        paragraphs: [
          "Many CEOs and founders now build the first version of their product themselves with AI tools, or hire a freelancer or agency who uses them. Progress is dramatic at first: screens, logins, and dashboards appear in days. Then it slows to a crawl. Every fix creates a new bug, simple features take weeks, and the launch date keeps moving.",
        ],
      },
      {
        heading: "Why it happens",
        bullets: [
          "Context limits: as the project grows, AI tools can't hold the whole system in mind, so changes in one place break another.",
          "No tests: nothing catches regressions, so bugs come back.",
          "Inconsistent structure: each prompt solved one problem its own way, leaving several patterns for the same thing.",
          "Hidden shortcuts: hard-coded values, missing error handling, and database designs that don't scale.",
          "Lost ownership: the person or agency who understood the code has moved on.",
        ],
      },
      {
        heading: "Warning signs your project has stalled",
        bullets: [
          "It has been \"two weeks from launch\" for more than two months.",
          "Fixing one bug regularly breaks something else.",
          "Nobody can tell you confidently how much work is left.",
          "The app slows down noticeably with more data or users.",
          "You're afraid to change anything before a demo.",
        ],
      },
      {
        heading: "How to finish it",
        bullets: [
          "Freeze new features briefly. Adding more on an unstable base makes it worse.",
          "Get an assessment: what works, what's broken, what's missing, and an estimate for each.",
          "Add tests around the flows that already work, so they stay working.",
          "Fix structural problems that block progress, such as data model issues or duplicated logic, without a full rewrite.",
          "Finish the remaining features in small increments, each one tested and demoed.",
          "Prepare to scale: indexes, background jobs, caching, and monitoring.",
          "Launch, then keep a maintenance plan so it doesn't drift back.",
        ],
      },
      {
        heading: "Rewrite or rescue?",
        paragraphs: [
          "A full rewrite is rarely the right first move. It resets the clock and throws away working parts. A rewrite makes sense only when the core data model is fundamentally wrong for the product, or the stack can't support a hard requirement. An assessment tells you which situation you're in.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can someone else take over a project my developer started?",
        answer:
          "Yes. A good team starts with a technical assessment, keeps the solid parts, and gives you a written plan before changing anything.",
      },
      {
        question: "How long does it take to finish a stalled project?",
        answer:
          "It depends on what's missing. After an assessment, most stalled MVPs can be stabilised and launched in a few weeks rather than months.",
      },
    ],
    relatedService: "finish-and-scale",
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
