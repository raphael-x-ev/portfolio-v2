import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-space-indigo-300 bg-space-indigo-200/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-4xl flex-col sm:flex-row sm:items-center sm:justify-between px-6 py-4 gap-4">
        <Link href="/" className="font-bold text-lg tracking-tight text-parchment hover:text-almond-silk transition-colors">
          {site.name}
        </Link>
        
        {/* Responsive Tabs Navigation */}
        <nav aria-label="Main Navigation" className="w-full sm:w-auto">
          <div className="flex overflow-x-auto gap-2 no-scrollbar py-1 sm:py-0 sm:flex-wrap sm:items-center">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium bg-space-indigo-300/60 text-lilac-ash-800 border border-space-indigo-400/50 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-dusty-grape-400 hover:text-parchment hover:shadow-md hover:shadow-black/30 active:translate-y-0 active:scale-[0.98]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
