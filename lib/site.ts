export const site = {
  name: "Raphael E. Valdez",
  title: "Raphael E. Valdez — Software Engineer | Full Stack Developer | Portfolio",
  description: "Personal portfolio: projects, career, and contact.",
  url: "https://example.com",
  links: {
    github: "https://github.com/raphael-x-ev",
    linkedin: "https://www.linkedin.com/in/raphael-e-valdez/",
    email: "mailto:raphaeal.valdez.e@gmail.com",
  },
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Career", href: "/career" },
  { label: "Projects", href: "/projects" },
] as const;
