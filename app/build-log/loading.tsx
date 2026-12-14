import { SectionHeading } from "@/components/ui/section-heading";

export default function BuildLogLoading() {
  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between">
        <SectionHeading>Build Log</SectionHeading>
        <div className="flex items-center gap-2.5 rounded-full bg-space-indigo-200 px-3 py-1 border border-space-indigo-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500" />
          </span>
          <span className="text-xs font-medium text-orange-400">Loading logs...</span>
        </div>
      </div>
      <p className="text-lilac-ash-900 leading-relaxed">
        Fetching latest AI work logs from GitHub...
      </p>

      {/* Render 3 placeholder skeleton cards with pulsing text lines */}
      <div className="flex flex-col gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-3 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-5"
          >
            <div className="flex items-baseline justify-between gap-2 border-b border-space-indigo-300/60 pb-2">
              <div className="h-5 w-1/2 animate-pulse rounded bg-space-indigo-300/80" />
              <div
                className="h-4 w-20 animate-pulse rounded bg-space-indigo-300/80"
                style={{ animationDelay: "150ms" }}
              />
            </div>
            <div className="flex gap-2 pt-1">
              <div
                className="h-5 w-16 animate-pulse rounded bg-space-indigo-300/60"
                style={{ animationDelay: "300ms" }}
              />
              <div
                className="h-5 w-20 animate-pulse rounded bg-space-indigo-300/60"
                style={{ animationDelay: "450ms" }}
              />
            </div>
            <div className="space-y-2 pt-2">
              <div
                className="h-4 w-full animate-pulse rounded bg-space-indigo-300/60"
                style={{ animationDelay: "600ms" }}
              />
              <div
                className="h-4 w-3/4 animate-pulse rounded bg-space-indigo-300/60"
                style={{ animationDelay: "750ms" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
