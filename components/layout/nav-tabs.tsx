"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import {
  BuildLogIcon,
  CareerIcon,
  HomeIcon,
  ProjectsIcon,
} from "@/components/ui/icons";

const ICONS = {
  home: HomeIcon,
  career: CareerIcon,
  projects: ProjectsIcon,
  "build-log": BuildLogIcon,
} as const;

/**
 * Icon-only navigation. Each tab is a round button with a soft halo (rim +
 * bloom + diffuse drop) so it reads like the reference pill rather than the
 * hard 3D edge used on the primary buttons.
 *
 * The label stays in the DOM as `sr-only` text, and drives both `aria-label`
 * and the native `title` tooltip on hover.
 */
export function NavTabs() {
  const pathname = usePathname();
  const current = pathname.replace(/\/+$/, "") || "/";

  return (
    <nav aria-label="Main Navigation" className="w-full sm:w-auto">
      <ul className="flex items-center gap-2.5">
        {nav.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive =
            item.href === "/"
              ? current === "/"
              : current === item.href || current.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                title={item.label}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`grid h-11 w-11 cursor-pointer place-items-center rounded-full border transition-[background-color,color,box-shadow,transform] duration-300 ease-out hover:bg-dusty-grape-400 hover:text-parchment active:scale-95 ${
                  isActive
                    ? "border-almond-silk-400/50 bg-dusty-grape-500 text-almond-silk shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_0_0_1px_rgba(201,173,167,0.45),0_0_0_4px_rgba(201,173,167,0.12),0_10px_22px_-8px_rgba(0,0,0,0.9)]"
                    : "border-space-indigo-400/60 bg-space-indigo-300 text-lilac-ash-800 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.10),0_0_0_4px_rgba(255,255,255,0.035),0_10px_22px_-8px_rgba(0,0,0,0.9)]"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="sr-only">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
