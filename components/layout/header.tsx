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
          <div className="flex overflow-x-auto gap-2 no-scrollbar pt-1 pb-2 pr-1 sm:flex-wrap sm:items-center sm:overflow-visible sm:pr-0">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-lg border border-space-indigo-400/50 bg-dusty-grape-400 px-3.5 py-2 text-sm font-medium text-lilac-ash-800 transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.14),4px_4px_0_0_var(--color-dusty-grape-600)] hover:bg-dusty-grape-500 hover:text-parchment active:translate-x-[2px] active:translate-y-[3px] active:shadow-none"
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
