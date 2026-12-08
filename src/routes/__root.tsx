import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";

import { ICON_SUBSET } from "@/components/site/icon";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { NotFound } from "@/components/site/not-found";
import { RouteError } from "@/components/site/route-error";
import { site } from "@/content/site";

import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import appCss from "../styles/globals.css?url";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.longRole,
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Riyadh",
    addressCountry: "SA",
  },
  knowsAbout: [...site.specialties],
  sameAs: [site.links.linkedin, site.links.github],
  worksFor: { "@type": "Organization", name: "Independent" },
  telephone: site.phones.map((p) => p.dial),
};

/** Lets search engines treat the domain as a named site, not loose pages. */
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "en",
  publisher: { "@type": "Person", name: site.name },
};

const defaultTitle = `${site.name} — ${site.role} | Flutter, Android & iOS | Riyadh`;
const defaultDescription =
  "Mobile Team Lead in Riyadh specializing in Flutter, Android, iOS, CI/CD, Fastlane, payments, APIs and production mobile app delivery.";
const ogImage = new URL("/opengraph-image.png", site.url).toString();

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#fbf9f5" },
      { name: "color-scheme", content: "light" },
      { title: defaultTitle },
      { name: "description", content: defaultDescription },
      { name: "application-name", content: site.name },
      { name: "author", content: site.name },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: site.url },
      { property: "og:site_name", content: site.name },
      { property: "og:title", content: defaultTitle },
      {
        property: "og:description",
        content:
          "Mobile products built to ship. Flutter, Android & iOS, CI/CD and production mobile app delivery.",
      },
      { property: "og:image", content: ogImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: `${site.name} — ${site.role} | Riyadh`,
      },
      { name: "twitter:description", content: "Mobile products built to ship." },
      { name: "twitter:image", content: ogImage },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/icon.png", type: "image/png", sizes: "64x64" },
      { rel: "apple-touch-icon", href: "/apple-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      /* Material Symbols, subsetted to the ~25 glyphs the site actually
         uses rather than the whole variable font. */
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=${ICON_SUBSET}&display=block`,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([personSchema, websiteSchema]),
      },
    ],
  }),
  component: RootLayout,
  notFoundComponent: NotFound,
  errorComponent: RouteError,
});

function RootLayout() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only rounded-lg bg-primary px-space-sm py-space-2xs text-on-primary focus:not-sr-only focus:absolute focus:top-space-2xs focus:left-space-2xs focus:z-100"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="w-full bg-surface pt-20">
          <Outlet />
        </main>
        <SiteFooter />
        <WhatsAppButton />
        <Analytics />
        <Scripts />
      </body>
    </html>
  );
}
