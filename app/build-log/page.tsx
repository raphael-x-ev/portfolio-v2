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
      const fetchedLogs: WorkLogEntry[] = [];
      const today = new Date();

      for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dateStr = d.toISOString().split("T")[0];

        const url = `https://raw.githubusercontent.com/raphael-x-ev/work-log/main/${dateStr}.md`;

        try {
          const res = await fetch(url);
          if (res.ok) {
            const text = await res.text();
            const parsed = parseMarkdownLog(text, dateStr);
            if (parsed) {
              fetchedLogs.push(parsed);
            }
          }
        } catch (err) {
          // Ignore missing days
        }
      }

      setLogs(fetchedLogs);
      setLoading(false);
    }

    fetchLogs();
  }, []);

  return (
    <div className="flex flex-col gap-8 py-8">
      <SectionHeading>Build Log</SectionHeading>
      <p className="text-lilac-ash-900 leading-relaxed">
        Recent AI work logs fetched live directly from the <code className="text-almond-silk">work-log</code> GitHub repository for the last 7 days.
      </p>

      {loading ? (
        <div className="flex flex-col gap-6 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-5 h-32"
            >
              <div className="h-5 w-1/3 rounded bg-space-indigo-300" />
              <div className="h-4 w-1/4 rounded bg-space-indigo-300" />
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
