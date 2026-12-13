import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="w-full border-t border-space-indigo-300 bg-space-indigo-200 text-lilac-ash-800">
      <div className="mx-auto flex w-full max-w-4xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 text-sm">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <div className="flex flex-wrap gap-6">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-almond-silk transition-colors">
            GitHub
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-almond-silk transition-colors">
            LinkedIn
          </a>
          <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-almond-silk transition-colors">
            WhatsApp
          </a>
          <a href={site.links.email} className="hover:text-almond-silk transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
