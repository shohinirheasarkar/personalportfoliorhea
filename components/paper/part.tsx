import { cn } from "@/lib/utils";

/** "Part. 01" chapter marker for the home page, which reads in order. */
export function Part({ n, className }: { n: string; className?: string }) {
  return (
    <p className={cn("font-heading flex items-baseline gap-2", className)}>
      <span className="text-2xl">Part.</span>
      <span className="text-[6.5rem] leading-[0.8]">{n}</span>
    </p>
  );
}
