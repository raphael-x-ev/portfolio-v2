import { SectionHeading } from "@/components/ui/section-heading";
import { getLast7DaysLogs } from "@/lib/github-logs";
import { BuildLogCard } from "@/components/build-log-card";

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
          No work log entries found for the last 7 days on GitHub. (Make sure your token has access to the private repository).
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {logs.map((log) => (
            <BuildLogCard key={log.date} log={log} />
          ))}
        </div>
      )}
    </div>
  );
}
