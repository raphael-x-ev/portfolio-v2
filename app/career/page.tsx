import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

export default function CareerPage() {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeading>Career</SectionHeading>

      <ol className="flex flex-col gap-6">
        {experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-semibold text-black dark:text-white">
                {job.role} · {job.company}
              </h3>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                {job.start} — {job.end ?? "Present"}
              </span>
            </div>
            <p className="text-zinc-600 dark:text-zinc-400">{job.summary}</p>
          </li>
        ))}
      </ol>

      <Link
        href="/"
        className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
      >
        ← Back home
      </Link>
    </div>
  );
}
