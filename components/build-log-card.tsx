"use client";

import { useState } from "react";
import { WorkLogEntry } from "@/lib/github-logs";

export function BuildLogCard({ log }: { log: WorkLogEntry }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const lines = log.content.split("\n");
  const previewLines = lines.slice(0, 3).join("\n");
  const hasMore = lines.length > 3;

  return (
    <article
      onClick={() => setIsExpanded(!isExpanded)}
      className="flex flex-col gap-3 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-5 shadow-sm cursor-pointer transition-colors hover:border-space-indigo-400"
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-space-indigo-300/60 pb-2">
        <h3 className="text-base font-semibold text-parchment">
          {log.title}
        </h3>
        <span className="text-xs font-medium text-almond-silk text-nowrap">
          {log.date}
        </span>
      </div>

      {log.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {log.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-space-indigo-300 px-2 py-0.5 text-xs font-medium text-almond-silk border border-space-indigo-400/50"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="text-lilac-ash-900 whitespace-pre-line text-sm leading-relaxed">
        {isExpanded ? log.content : previewLines}
        {!isExpanded && hasMore && "..."}
      </div>

      {hasMore && (
        <span className="mt-1 w-fit text-xs font-semibold text-almond-silk hover:text-parchment transition-colors">
          {isExpanded ? "Show Less ↑" : "Show More ↓"}
        </span>
      )}
    </article>
  );
}
