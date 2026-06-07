import { cn } from "@/lib/utils";
import emblem from "@/assets/eae-emblem.png";

export function BrandMark({
  className,
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const dim = size === "lg" ? "size-16" : size === "sm" ? "size-9" : "size-12";
  return (
    <div
      className={cn(
        "grid place-items-center overflow-hidden rounded-2xl bg-white p-1 shadow-sm ring-1 ring-border",
        dim,
        className,
      )}
    >
      <img src={emblem} alt="EAE Emblem" className="h-full w-full object-contain" />
    </div>
  );
}
