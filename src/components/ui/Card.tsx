import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-[#101218] border border-[#1F242D] rounded-lg transition-colors duration-200 hover:border-[#2B7FFF]/45",
        className,
      )}
      {...props}
    />
  );
}
