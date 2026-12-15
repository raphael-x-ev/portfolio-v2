import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { WhatsappButton } from "@/components/ui/whatsapp-modal";
import { EmailButton } from "@/components/ui/email-modal";

export function Hero() {
  return (
    <section className="flex flex-col gap-8 py-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-space-indigo-300 bg-space-indigo-200/50 p-8 shadow-sm backdrop-blur">
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-space-indigo-300 px-3 py-1 text-xs font-medium text-almond-silk border border-space-indigo-400">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for Opportunities
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-parchment">
          {site.name}
        </h1>
        <p className="max-w-xl text-lg text-lilac-ash-900 leading-relaxed">
          {site.description} Crafting robust web applications, scalable architectures, and delightful user experiences.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href="/projects"
            className="rounded-xl bg-almond-silk px-5 py-2.5 text-sm font-semibold text-space-indigo-100 transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),4px_4px_0_0_var(--color-almond-silk-400)] active:translate-x-[2px] active:translate-y-[3px] active:shadow-none hover:bg-parchment"
          >
            Explore Projects
          </a>
          <a
            href="/career"
            className="rounded-xl border border-space-indigo-400 bg-space-indigo-300 px-5 py-2.5 text-sm font-semibold text-parchment transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),4px_4px_0_0_var(--color-space-indigo-600)] active:translate-x-[2px] active:translate-y-[3px] active:shadow-none hover:bg-dusty-grape"
          >
            View Career
          </a>
          <a
            href="/resume.pdf"
            download="Raphael_Valdez_Resume.pdf"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-space-indigo-400 bg-space-indigo-300 px-5 py-2.5 text-sm font-semibold text-almond-silk transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),4px_4px_0_0_var(--color-space-indigo-600)] active:translate-x-[2px] active:translate-y-[3px] active:shadow-none hover:bg-dusty-grape hover:text-parchment"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons row */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-space-indigo-300/60">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-lilac-ash-900 hover:text-almond-silk transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-5 h-5" />
            <span>GitHub</span>
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-lilac-ash-900 hover:text-almond-silk transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-5 h-5" />
            <span>LinkedIn</span>
          </a>
          <WhatsappButton className="flex items-center gap-2 text-sm font-medium text-lilac-ash-900 hover:text-almond-silk transition-colors" />
          <EmailButton className="flex items-center gap-2 text-sm font-medium text-lilac-ash-900 hover:text-almond-silk transition-colors" />
        </div>
      </div>

      {/* Highlights / Quick Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-space-indigo-300 bg-space-indigo-200/30 p-5">
          <h3 className="text-sm font-medium text-lilac-ash-800">Focus</h3>
          <p className="mt-1 text-lg font-semibold text-parchment">Full Stack Engineering</p>
        </div>
        <div className="rounded-xl border border-space-indigo-300 bg-space-indigo-200/30 p-5">
          <h3 className="text-sm font-medium text-lilac-ash-800">Stack</h3>
          <p className="mt-1 text-lg font-semibold text-parchment">React, Next.js, TypeScript</p>
        </div>
        <div className="rounded-xl border border-space-indigo-300 bg-space-indigo-200/30 p-5">
          <h3 className="text-sm font-medium text-lilac-ash-800">Location</h3>
          <p className="mt-1 text-lg font-semibold text-parchment">Remote / Global</p>
        </div>
      </div>
    </section>
  );
}
