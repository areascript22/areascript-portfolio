import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "text-[#08090C] bg-white hover:bg-slate-200",
  secondary:
    "text-white border border-white/25 bg-[#101218]/65 backdrop-blur-md hover:bg-white/10 hover:border-white/45",
  ghost:
    "text-slate-300 border border-[#1F242D] hover:border-slate-500 hover:text-white",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", type = "button", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 px-5 py-2.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
});
