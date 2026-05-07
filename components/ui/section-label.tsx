import { cn } from "@/lib/utils/cn";

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-brand bg-transparent px-4 py-2",
        className,
      )}
    >
      <span className="h-3 w-3 rounded-full bg-brand shrink-0" />
      <span className="text-[15px] font-medium text-black">{children}</span>
    </div>
  );
}
