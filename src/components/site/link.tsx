import { Link as RouterLink } from "@tanstack/react-router";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href" | "ref"> & { href: string };

/**
 * `href`-style wrapper so call sites (and nav data in content/) stay plain
 * strings. Router `to` is a typed route union; every href here is an internal
 * path that exists, so the cast is safe.
 */
export default function Link({ href, ...props }: Props) {
  return <RouterLink to={href as "/"} {...props} />;
}
