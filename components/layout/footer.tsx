import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon, EmailIcon } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="w-full border-t border-space-indigo-300 bg-space-indigo-200 text-lilac-ash-800">
      <div className="mx-auto flex w-full max-w-4xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-6 text-sm">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <div className="flex flex-wrap items-center gap-6">
          <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-almond-silk transition-colors" aria-label="GitHub">
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-almond-silk transition-colors" aria-label="LinkedIn">
            <LinkedinIcon className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-almond-silk transition-colors" aria-label="WhatsApp">
            <WhatsappIcon className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
          <a href={site.links.email} className="flex items-center gap-1.5 hover:text-almond-silk transition-colors" aria-label="Email">
            <EmailIcon className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
