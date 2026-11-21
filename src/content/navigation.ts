export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Services",
    items: [
      { label: "Prototype to Production", href: "/services/prototype-to-production" },
      { label: "Finish & Scale Stalled Products", href: "/services/finish-and-scale" },
      { label: "AI-Accelerated Development", href: "/services/custom-software-development" },
      { label: "AI Agents & Automation", href: "/services/ai-agents-automation" },
      { label: "Maintenance Plans", href: "/services/software-maintenance" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Our Work", href: "/work" },
      { label: "Guides", href: "/guides" },
      { label: "Process", href: "/#process" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
