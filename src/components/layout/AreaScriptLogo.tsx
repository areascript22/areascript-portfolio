import Image from "next/image";
import { cn } from "@/lib/cn";

interface AreaScriptLogoProps {
  className?: string;
}

export function AreaScriptLogo({ className }: AreaScriptLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none",
        className,
      )}
    >
      <Image
        src="/icons/logo_areascript.png"
        alt=""
        width={44}
        height={44}
        aria-hidden="true"
        className="shrink-0"
      />
      <span className="font-display text-[17px] font-semibold tracking-[-0.03em] text-white">
        AreaScript
      </span>
    </span>
  );
}
