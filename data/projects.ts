export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "portfolio-v2",
    title: "Portfolio v2",
    description: "This site — Next.js App Router, Tailwind, static export.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    repo: "https://github.com/raphael-x-ev/portfolio-v2",
  },
  {
    slug: "triangle-pos",
    title: "Triangle POS",
    description:
      "Web-based point-of-sale system for small and large stores, with barcode scanner device integration and monthly sales summaries. A vibe-coded product I built and sell.",
    tags: ["React", "TypeScript", "Vite", "Expo", "Vibe Coded"],
    repo: "https://github.com/raphael-x-ev/triangle-pos",
  },
  {
    slug: "react-baguiosbest",
    title: "Baguio's Best Choice Food Products",
    description: "Static Landing Page for showcasing products of Baguio's Best Choice Food Products built with React.",
    tags: ["React", "JavaScript", "CSS"],
    repo: "https://github.com/raphael-x-ev/react-baguiosbest",
  },
  {
    slug: "portfolio-v1",
    title: "Portfolio v1",
    description: "Initial version of personal portfolio built with React, React Router, Semantic UI React, and Webpack.",
    tags: ["React", "JavaScript", "SASS", "Webpack", "Semantic UI"],
    repo: "https://github.com/raphael-x-ev/raphaelv",
  },
];
