import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = { src: string; alt: string; className?: string; eager?: boolean };

/** Image with a soft loading shimmer and a graceful fallback if the remote photo fails. */
export function SmartImage({ src, alt, className, eager }: Props) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {state === "loading" && <div className="absolute inset-0 animate-pulse bg-linear-to-l from-muted via-secondary to-muted" />}
      {state === "error" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center text-muted-foreground">
          <ImageOff className="size-7" aria-hidden />
          <span className="text-xs">تصویر در دسترس نیست</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setState("ok")}
          onError={() => setState("error")}
          ref={(el) => { if (el?.complete && el.naturalWidth > 0 && state === "loading") setState("ok"); }}
          className={cn("h-full w-full object-cover transition-opacity duration-700", state === "ok" ? "opacity-100" : "opacity-0")}
        />
      )}
    </div>
  );
}