import { SectionHeading } from "@/components/ui/section-heading";
import { getLast7DaysLogs } from "@/lib/github-logs";

export default async function BuildLogPage() {
  const logs = await getLast7DaysLogs();

  return (
    <div className="flex flex-col gap-8 py-8">
      <SectionHeading>Build Log</SectionHeading>
      <p className="text-lilac-ash-900 leading-relaxed">
        Recent AI work logs fetched directly from the <code className="text-almond-silk">work-log</code> GitHub repository for the last 7 days.
      </p>

      {logs.length === 0 ? (
        <div className="rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-6 text-lilac-ash-900">
          No work log entries found for the last 7 days on GitHub.
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {logs.map((log) => (
            <article
              key={log.date}
              className="flex flex-col gap-4 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-6 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-space-indigo-300/60 pb-3">
                <h3 className="text-xl font-semibold text-parchment">
                  {log.title}
                </h3>
                <span className="text-sm font-medium text-almond-silk">
                  {log.date}
                </span>
              </div>

              {log.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {log.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-space-indigo-300 px-2.5 py-1 text-xs font-medium text-almond-silk border border-space-indigo-400/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="text-lilac-ash-900 whitespace-pre-line text-sm leading-relaxed">
                {log.content}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
