/**
 * Public contact details shown on the site (contact page, footer, structured data).
 * These are public by design, so they live in code rather than environment variables.
 * Links must start with https:// or they won't be rendered.
 */
export const CONTACT = {
  email: "softforgeai@gmail.com",
  linkedin: "https://www.linkedin.com/in/softforge-ai",
  calendarUrl: "https://calendly.com/softforgeai/30min",
} as const;
