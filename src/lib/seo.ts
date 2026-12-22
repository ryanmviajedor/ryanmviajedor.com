import { site } from "@/content/site";

/** Per-route head: title (with site suffix), description and canonical URL. */
export function pageHead(opts: {
  title?: string;
  description: string;
  path: string;
}) {
  return {
    meta: [
      ...(opts.title ? [{ title: `${opts.title} · ${site.name}` }] : []),
      { name: "description", content: opts.description },
    ],
    links: [{ rel: "canonical", href: new URL(opts.path, site.url).toString() }],
  };
}
