import { SectionHeading } from "@/components/ui/section-heading";

export default function BuildLogLoading() {
  return (
    <div className="flex flex-col gap-8 py-8 animate-pulse">
      <SectionHeading>Build Log</SectionHeading>
      <p className="text-lilac-ash-900 leading-relaxed">
        Fetching latest AI work logs from GitHub...
      </p>

      {/* Render 3 placeholder skeleton cards */}
      <div className="flex flex-col gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-3 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-5 h-32"
          >
            <div className="flex justify-between items-center">
              <div className="h-5 w-1/3 rounded bg-space-indigo-300" />
              <div className="h-4 w-20 rounded bg-space-indigo-300" />
            </div>
            <div className="h-3 w-1/4 rounded bg-space-indigo-300" />
            <div className="h-4 w-full rounded bg-space-indigo-300 mt-2" />
          </div>
        ))}
      </div>
    </div>
  );
}