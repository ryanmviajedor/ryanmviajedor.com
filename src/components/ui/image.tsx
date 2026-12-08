import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

type Props = Omit<ComponentProps<"img">, "src" | "alt"> & {
  src: string;
  alt: string;
  /** Fill the nearest positioned parent, like next/image `fill`. */
  fill?: boolean;
  /** Above-the-fold image: load eagerly at high priority. */
  priority?: boolean;
};

/*
 * shortcut: plain <img>, no resizing or AVIF/WebP — ship pre-optimised files
 * from public/. Upgrade to an image CDN/Vite plugin if the asset count grows.
 */
export function Image({ fill, priority, className, ...props }: Props) {
  return (
    <img
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={cn(fill && "absolute inset-0 size-full", className)}
      {...props}
    />
  );
}
