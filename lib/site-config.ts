// Single source of truth for the site URL. A constant, not an env var: a stale
// value saved in Vercel once pointed every share preview at a dead domain.
export const siteUrl = "https://nyazulansari.dev";

export const siteConfig = {
  name: "Nyazul Ansari",
  role: "Backend Engineer — Java / Spring Boot",
  tagline:
    "I build multi-tenant systems that hold up under concurrency, not just under a demo.",
  email: "ansarinyazul2003@gmail.com",
  github: "https://github.com/Nyazul",
  linkedin: "https://linkedin.com/in/nyazul-ansari",
  // This site's own source - the status panel links the live commit here.
  // Set to "" if the repository is ever made private.
  sourceRepo: "https://github.com/Nyazul/Portfolio",
  availability: "Open to backend roles",
  location: "Pune, India",
};
