export type Experience = {
  company: string;
  role: string;
  start: string;
  end?: string;
  summary: string;
};

export const experience: Experience[] = [
  {
    company: "Company",
    role: "Software Engineer",
    start: "2024",
    summary: "Describe what you built and the impact it had.",
  },
];
