import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 select-none",
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded",
          variant === "light" ? "bg-white" : "bg-brand",
        )}
      >
        <Image
          src="/brand/logo.png"
          alt="POOLCORP"
          width={36}
          height={36}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <span
        className={cn(
          "text-lg font-bold tracking-[0.02em]",
          variant === "light" ? "text-white" : "text-slate-900",
        )}
      >
        POOLCORP
      </span>
    </span>
  );
}
