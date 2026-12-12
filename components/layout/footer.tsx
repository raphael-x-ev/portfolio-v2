import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-6 text-sm text-zinc-600 dark:text-zinc-400">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <div className="flex gap-4">
          <a href={site.links.github} className="hover:text-black dark:hover:text-white">
            GitHub
          </a>
          <a href={site.links.linkedin} className="hover:text-black dark:hover:text-white">
            LinkedIn
          </a>
          <a href={site.links.email} className="hover:text-black dark:hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
