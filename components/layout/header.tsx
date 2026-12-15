import Link from "next/link";
import { NavTabs } from "@/components/layout/nav-tabs";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-space-indigo-300 bg-space-indigo-200/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-4xl flex-col sm:flex-row sm:items-center sm:justify-between px-6 py-4 gap-4">
        <Link href="/" className="hidden sm:block font-bold text-lg tracking-tight text-parchment hover:text-almond-silk transition-colors">
          {site.name}
        </Link>

        <NavTabs />
      </div>
    </header>
  );
}
