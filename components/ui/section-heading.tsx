import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2 className={cn("text-3xl font-bold text-black dark:text-white", className)}>
      {children}
    </h2>
  );
}
