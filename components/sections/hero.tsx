import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="flex flex-col gap-4">
      <h1 className="text-5xl font-bold tracking-tight text-black dark:text-white">
        {site.name}
      </h1>
      <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
        {site.description}
      </p>
    </section>
  );
}
