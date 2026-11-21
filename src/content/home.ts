import type { LucideIcon } from "lucide-react";
import {
  Bot,
  FileSearch,
  Workflow,
  Cloud,
  Target,
  ShieldCheck,
  Gauge,
  MessagesSquare,
  Code,
  Handshake,
  Search,
  PenTool,
  Hammer,
  Rocket,
  LineChart,
} from "lucide-react";

export const capabilities: { label: string; icon: LucideIcon }[] = [
  { label: "Prototype to Production", icon: ShieldCheck },
  { label: "AI-Accelerated Development", icon: Code },
  { label: "AI Agents", icon: Bot },
  { label: "RAG & Knowledge Systems", icon: FileSearch },
  { label: "Testing & CI/CD", icon: Workflow },
  { label: "Cloud & Monitoring", icon: Cloud },
];

export const audiences = [
  "Founders with an AI-built MVP",
  "CEOs with a stalled software project",
  "Non-technical founders",
  "SaaS companies adding AI",
  "Small & mid-sized businesses",
  "Teams with an inherited codebase",
];

export const problemsWeSolve = [
  "AI-built apps that break with real users",
  "Projects stuck at 80% that never ship",
  "Security holes and exposed customer data",
  "AI experiments that never reach production",
];

export const principles: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Business outcomes first",
    description:
      "We start with the problem and the result you need, then choose the technology — not the other way around.",
    icon: Target,
  },
  {
    title: "AI speed, production quality",
    description:
      "We build fast with AI tools, and every change is reviewed, typed, and tested before it reaches your users.",
    icon: Gauge,
  },
  {
    title: "Engineering discipline",
    description:
      "Typed code, automated tests, code review, and CI/CD on every project. Built to be maintained, not just demoed.",
    icon: Code,
  },
  {
    title: "Security & privacy by design",
    description:
      "Least-privilege access, careful data handling, and clear choices about which data reaches which model.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent communication",
    description:
      "Regular demos, written updates, and direct access to the engineers building your product.",
    icon: MessagesSquare,
  },
  {
    title: "You own what we build",
    description:
      "Clean, documented code and infrastructure in your accounts. No lock-in, no black boxes.",
    icon: Handshake,
  },
];

export const processSteps: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Audit",
    description: "We review your app or idea and give you a clear, ranked list of risks and priorities.",
    icon: Search,
  },
  {
    title: "Plan",
    description: "A fixed scope, timeline, and price for the work that matters most.",
    icon: PenTool,
  },
  {
    title: "Build & fix",
    description: "AI-accelerated engineering in short cycles, with every change reviewed and tested.",
    icon: Hammer,
  },
  {
    title: "Launch",
    description: "Secure deployment, monitoring, and backups in accounts you own.",
    icon: Rocket,
  },
  {
    title: "Maintain",
    description: "Monthly monitoring, fixes, and new features as your product grows.",
    icon: LineChart,
  },
];

export const engagementModels: { title: string; bestFor: string; description: string; points: string[] }[] = [
  {
    title: "Production-readiness audit",
    bestFor: "Start here",
    description:
      "A fixed-price review of your app covering security, reliability, performance, and operations, with every issue ranked by risk.",
    points: ["Scored audit report", "Prioritised fix plan", "Walkthrough call"],
  },
  {
    title: "Fixed-scope build or rescue",
    bestFor: "A defined project",
    description:
      "We fix the critical issues from the audit, or build your MVP, AI agent, or application to an agreed scope.",
    points: ["Agreed scope, timeline, and price", "Working demos as we go", "Tests, CI/CD & documentation"],
  },
  {
    title: "Ongoing development & maintenance",
    bestFor: "After launch",
    description:
      "A monthly plan: we monitor your product, keep it secure and up to date, and ship new features every month.",
    points: ["Monitoring & incident response", "Updates & bug fixes", "Monthly feature work, month to month"],
  },
];

export const techStack: { group: string; items: string[] }[] = [
  {
    group: "AI & Machine Learning",
    items: ["OpenAI", "Anthropic Claude", "Open-source LLMs", "LangChain", "LlamaIndex", "pgvector", "Pinecone"],
  },
  {
    group: "Frontend & Mobile",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "React Native"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Redis", "GraphQL"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "Google Cloud", "Azure", "Vercel", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
  },
];

/** Homepage FAQ. Written as direct, self-contained answers so search engines
 * and AI assistants can quote them accurately. Also emitted as FAQPage schema. */
export const homeFaqs: { question: string; answer: string }[] = [
  {
    question: "What does SoftForge AI do?",
    answer:
      "SoftForge AI is a software engineering company that makes AI-built apps production-ready. We fix, secure, test, and deploy apps built with tools like Lovable, Bolt, Cursor, Replit, and v0; finish and scale stalled software projects; build custom software and AI agents; and maintain them on monthly plans.",
  },
  {
    question: "Can you fix an app I built with Lovable, Bolt, Cursor, or Replit?",
    answer:
      "Yes. We start with a production-readiness audit covering security, reliability, performance, and operations, then fix the issues in order of risk. Most AI-built apps don't need a rewrite.",
  },
  {
    question: "Can you finish a software project that another developer, agency, or AI tool started?",
    answer:
      "Yes. We take over existing codebases, assess what works and what's missing, give you an honest estimate, then finish the features and ship to production with weekly demos.",
  },
  {
    question: "Who does SoftForge AI work with?",
    answer:
      "Founders, CEOs, and small and mid-sized businesses, especially non-technical founders who built a first version with AI tools and now need it to be reliable, secure, and scalable.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Audits are fixed-price. Fixes and builds are quoted as a fixed scope after the audit or a scoping call. Maintenance and ongoing development run on month-to-month plans with no long-term contract.",
  },
  {
    question: "Where is SoftForge AI based, and where do you work?",
    answer:
      "We work remotely with clients in the United States, United Kingdom, Canada, Australia, and Europe.",
  },
];
