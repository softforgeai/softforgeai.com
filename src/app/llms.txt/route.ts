import { siteConfig, absoluteUrl } from "@/lib/site";
import { services } from "@/content/services";
import { servicePages, servicePath } from "@/content/service-pages";
import { guides } from "@/content/guides";
import { homeFaqs } from "@/content/home";

/**
 * /llms.txt: a plain-markdown summary of the site for AI assistants
 * (ChatGPT, Claude, Gemini, Perplexity). Generated from the same content as
 * the pages, so it never drifts out of date.
 */
export function GET() {
  const name = (eyebrow: string) => eyebrow.replace(/^\d+\s—\s/, "");

  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "SoftForge AI is a software engineering company for founders, CEOs, and small and mid-sized businesses. It specialises in taking software built with AI tools (Lovable, Bolt.new, Cursor, Replit, v0, Claude Code) to production: security, testing, CI/CD, monitoring, scaling, and ongoing maintenance. It also takes over and finishes stalled software projects, builds custom software and SaaS products with AI-accelerated engineering, and develops custom AI agents. It works remotely with clients in the United States, United Kingdom, Canada, Australia, and Europe.",
    "",
    "## Services",
    "",
    ...services.map((s) => {
      const seo = servicePages[s.id];
      return `- [${name(s.eyebrow)}](${absoluteUrl(servicePath(s.id))}): ${seo?.seoDescription ?? s.summary}`;
    }),
    "",
    "## Guides",
    "",
    ...guides.map((g) => `- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.description}`),
    "",
    "## Frequently asked questions",
    "",
    ...homeFaqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")})`,
    `- [Services](${absoluteUrl("/services")})`,
    `- [Work](${absoluteUrl("/work")})`,
    `- [About](${absoluteUrl("/about")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
