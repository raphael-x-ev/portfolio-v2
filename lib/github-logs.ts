export type WorkLogEntry = {
  date: string;
  title: string;
  tags: string[];
  public: boolean;
  content: string;
};

export async function getLast7DaysLogs(): Promise<WorkLogEntry[]> {
  const logs: WorkLogEntry[] = [];
  const token = process.env.GITHUB_TOKEN;
  const headers: HeadersInit = {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    Accept: "application/vnd.github.v3.raw",
    "User-Agent": "Portfolio-App",
  };

  // Generate last 7 days dates (YYYY-MM-DD)
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];

    const url = `https://api.github.com/repos/raphael-x-ev/work-log/contents/${dateStr}.md`;

    try {
      const res = await fetch(url, { headers, next: { revalidate: 3600 } });
      if (res.ok) {
        const text = await res.text();
        const parsed = parseMarkdownLog(text, dateStr);
        if (parsed) {
          logs.push(parsed);
        }
      }
    } catch (err) {
      // Ignore fetch errors for missing dates
    }
  }

  return logs;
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
