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

  useEffect(() => {
    async function fetchLogs() {
      try {
        const listRes = await fetch("https://api.github.com/repos/raphael-x-ev/work-log/contents");
        if (!listRes.ok) return;

        const items = await listRes.json();
        if (!Array.isArray(items)) return;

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
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();
  }, []);

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between">
        <SectionHeading>Build Log</SectionHeading>
        <div className="flex items-center gap-2.5 rounded-full bg-space-indigo-200 px-3 py-1 border border-space-indigo-300">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${
                loading ? "bg-orange-500" : "bg-emerald-500"
              } opacity-75`}
            />
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                loading ? "bg-orange-500" : "bg-emerald-500"
              }`}
            />
          </span>
          <span
            className={`text-xs font-medium ${
              loading ? "text-orange-400" : "text-emerald-400"
            }`}
          >
            {loading ? "Loading logs..." : "Live from GitHub"}
          </span>
        </div>
      </div>
      <p className="text-lilac-ash-900 leading-relaxed">
        Recent AI work logs fetched live directly from the <code className="text-almond-silk">work-log</code> GitHub repository for the last 7 days.
      </p>

      {loading ? (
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
          No work log entries found for the last 7 days on GitHub.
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
