import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-8 py-8">
      <SectionHeading>Projects</SectionHeading>

      <ul className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li
            key={project.slug}
            className="flex flex-col gap-3 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-6 transition-colors hover:border-space-indigo-400"
          >
            <h3 className="font-semibold text-parchment text-lg">
              {project.title}
            </h3>
            <p className="text-sm text-lilac-ash-900 leading-relaxed">
              {project.description}
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-space-indigo-300 px-2.5 py-1 text-xs font-medium text-almond-silk border border-space-indigo-400/50"
                >
                  {tag}
                </span>
              ))}
            </div>
            {(project.href ?? project.repo) && (
              <a
                href={project.href ?? project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-almond-silk hover:text-parchment transition-colors pt-2 w-fit"
              >
                View Project →
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
