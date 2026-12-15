"use client";

import { useState, useEffect } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { BuildLogCard } from "@/components/build-log-card";

export type WorkLogEntry = {
  date: string;
  title: string;
  tags: string[];
  public: boolean;
  content: string;
};

export default function BuildLogPage() {
  const [logs, setLogs] = useState<WorkLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    async function fetchLogs() {
      setLoading(true);
      setError(null);
      try {
        const listRes = await fetch("https://api.github.com/repos/raphael-x-ev/work-log/contents");
        if (!listRes.ok) {
          throw new Error(`GitHub API responded with ${listRes.status}`);
        }

        const items = await listRes.json();
        if (!Array.isArray(items)) {
          throw new Error("Unexpected response from GitHub API");
        }

        const mdFiles = items.filter(
          (item: any) => item.type === "file" && /^\d{4}-\d{2}-\d{2}\.md$/.test(item.name)
        );

        mdFiles.sort((a: any, b: any) => b.name.localeCompare(a.name));
        const recentFiles = mdFiles.slice(0, 7);

        const fetchedLogs: WorkLogEntry[] = [];

        for (const file of recentFiles) {
          const fileRes = await fetch(file.download_url);
          if (fileRes.ok) {
            const text = await fileRes.text();
            const fallbackDate = file.name.replace(".md", "");
            const parsed = parseMarkdownLog(text, fallbackDate);
            if (parsed) {
              fetchedLogs.push(parsed);
            }
          }
        }

        setLogs(fetchedLogs);
      } catch (err) {
        console.error("Failed to fetch work logs:", err);
        setError("Failed to fetch work logs from GitHub. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();
  }, [attempt]);

  const statusDot = error ? "bg-red-500" : loading ? "bg-orange-500" : "bg-emerald-500";
  const statusText = error ? "Failed to load" : loading ? "Loading logs..." : "Live from GitHub";
  const statusTextColor = error ? "text-red-400" : loading ? "text-orange-400" : "text-emerald-400";

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between">
        <SectionHeading>Build Log</SectionHeading>
        <div className="flex items-center gap-2.5 rounded-full bg-space-indigo-200 px-3 py-1 border border-space-indigo-300">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${statusDot} opacity-75`}
            />
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${statusDot}`} />
          </span>
          <span className={`text-xs font-medium ${statusTextColor}`}>
            {statusText}
          </span>
        </div>
      </div>
      <p className="text-lilac-ash-900 leading-relaxed">
        Recent AI work logs fetched live directly from the <code className="text-almond-silk">work-log</code> GitHub repository.
      </p>

      {error ? (
        <div className="flex flex-col gap-4 rounded-xl border border-red-500/40 bg-red-500/10 p-6">
          <p className="text-sm font-medium text-red-400">{error}</p>
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="w-fit cursor-pointer rounded-lg border border-red-500/40 bg-red-500/15 px-4 py-2 text-sm font-semibold text-red-300 transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[3px_3px_0_0_rgba(127,29,29,0.55)] hover:bg-red-500/25 active:translate-x-[1px] active:translate-y-[2px] active:shadow-none"
          >
            Try again
          </button>
        </div>
      ) : loading ? (
        <div className="flex flex-col gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-5"
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-space-indigo-300/60 pb-2">
                <div className="h-5 w-1/2 animate-pulse rounded bg-space-indigo-300/80" />
                <div
                  className="h-4 w-20 animate-pulse rounded bg-space-indigo-300/80"
                  style={{ animationDelay: "150ms" }}
                />
              </div>
              <div className="flex gap-2 pt-1">
                <div
                  className="h-5 w-16 animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "300ms" }}
                />
                <div
                  className="h-5 w-20 animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "450ms" }}
                />
              </div>
              <div className="space-y-2 pt-2">
                <div
                  className="h-4 w-full animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "600ms" }}
                />
                <div
                  className="h-4 w-3/4 animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "750ms" }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : logs.length === 0 ? (
        <div className="rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-6 text-lilac-ash-900">
          No work log entries found in the GitHub repository.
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

function parseMarkdownLog(markdown: string, fallbackDate: string): WorkLogEntry | null {
  const frontmatterRegex = /^---\s*([\s\S]*?)\s*---/;
  const match = markdown.match(frontmatterRegex);

  let date = fallbackDate;
  let title = "Work Log";
  let tags: string[] = [];
  let isPublic = false;

  if (match) {
    const fm = match[1];
    const dateMatch = fm.match(/date:\s*(.+)/);
    if (dateMatch) date = dateMatch[1].trim();

    const titleMatch = fm.match(/title:\s*(.+)/);
    if (titleMatch) title = titleMatch[1].trim().replace(/^["']|["']$/g, '');

    const tagsMatch = fm.match(/tags:\s*\[(.*?)\]/);
    if (tagsMatch) {
      tags = tagsMatch[1].split(',').map(t => t.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    }

    const publicMatch = fm.match(/public:\s*(true|false)/i);
    if (publicMatch) isPublic = publicMatch[1].toLowerCase() === 'true';
  }

  const content = markdown.replace(frontmatterRegex, '').trim();

  return {
    date,
    title,
    tags,
    public: isPublic,
    content,
  };
}
