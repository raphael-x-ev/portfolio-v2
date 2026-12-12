import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading>Projects</SectionHeading>

      <ul className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="flex flex-col gap-2 rounded-lg border border-zinc-200 p-5 dark:border-zinc-800"
          >
            <h3 className="font-semibold text-black dark:text-white">
              {project.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            {(project.href ?? project.repo) && (
              <a
                href={project.href ?? project.repo}
                className="text-sm text-zinc-600 underline hover:text-black dark:text-zinc-400 dark:hover:text-white"
              >
                View
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
