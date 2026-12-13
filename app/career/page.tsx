import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";

export default function CareerPage() {
  return (
    <div className="flex flex-col gap-8 py-8">
      <SectionHeading>Career</SectionHeading>

      <ol className="flex flex-col gap-6">
        {experience.map((job) => (
          <li
            key={`${job.company}-${job.start}`}
            className="flex flex-col gap-2 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="font-semibold text-parchment text-lg">
                {job.role} · <span className="text-almond-silk">{job.company}</span>
              </h3>
              <span className="text-sm font-medium text-lilac-ash-800">
                {job.start} — {job.end ?? "Present"}
              </span>
            </div>
            <p className="text-lilac-ash-900 leading-relaxed">{job.summary}</p>
          </li>
        ))}
      </ol>

      <Link
        href="/"
        className="text-sm font-medium text-almond-silk hover:text-parchment transition-colors w-fit"
      >
        ← Back home
      </Link>
    </div>
  );
}
