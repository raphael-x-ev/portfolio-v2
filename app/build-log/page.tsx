import { SectionHeading } from "@/components/ui/section-heading";

export default function buildLog() {
    return (
        <div className="flex flex-col gap-8 py-8">
            <SectionHeading>Build Log</SectionHeading>
            <div className="rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-6">
                <p className="text-lilac-ash-900 leading-relaxed">
                  This is the build log page documenting ongoing updates, architectural decisions, and experiments in building this portfolio.
                </p>
            </div>
        </div>
    );  
}