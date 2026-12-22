/**
 * Case studies.
 *
 * Every narrative field is optional and rendered only when present, so a
 * partially-filled entry degrades to a clean summary rather than an empty
 * heading. Nothing here may be written speculatively — if a field isn't
 * supplied by Ryan, it stays absent.
 */

export type CaseStudyLink = {
  label: string;
  href: string;
  /**
   * Official store badge. When present the link renders as the badge instead
   * of a text pill; `label` becomes its alt text and the link's accessible
   * name. Sizes are chosen so both badges' artwork renders 40px tall — see the
   * note on the store links below.
   */
  badge?: { src: string; width: number; height: number };
};

export type Screenshot = {
  src: string;
  alt: string;
};

export type CaseStudy = {
  slug: string;
  name: string;
  /** One line, shown on the card. */
  tagline: string;
  category: string;
  role: string;
  platforms: string[];
  technologies: string[];
  /** Headline outcome. Only figures Ryan has confirmed. */
  metric?: { value: string; caption: string };
  /** Card art. Omitted until a real screenshot exists — never a stand-in. */
  image?: Screenshot;

  /* ---- Detail-page narrative. Populate to unlock /work/<slug>. ---- */
  problem?: string;
  solution?: string;
  architecture?: string;
  challenges?: string[];
  results?: string[];
  screenshots?: Screenshot[];
  links?: CaseStudyLink[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "aldrees",
    name: "Aldrees Mobile Apps",
    tagline:
      "Consumer mobile app for one of Saudi Arabia's largest fuel and logistics companies.",
    category: "Mobile Application",
    role: "Mobile Team Lead",
    platforms: ["Android", "iOS"],
    technologies: ["Flutter", "Android", "iOS", "REST APIs", "CI/CD", "Fastlane"],
    metric: {
      value: "629K+",
      caption: "Downloads across the App Store and Google Play",
    },
    image: {
      src: "/images/aldrees-app.webp",
      alt: "Four iPhone screens from the Aldrees app: sign-in, a map of Aldrees fuel stations, the fleet and finance menu, and a balance top-up screen offering Apple Pay.",
    },
    /*
     * Apple canonicalises to the numeric id, which avoids percent-encoding the
     * Arabic slug in the original URL. Both verified reachable.
     *
     * Badges are the unmodified official assets, as both vendors' brand
     * guidelines require. Their canvases differ: Apple's is nearly all
     * artwork, while Google's carries 41px of mandated clear space on every
     * side, so its artwork is only 67% of canvas height. Rendering Google's
     * canvas at 60px and Apple's at 40px makes both artworks 40px tall —
     * without that compensation Google's badge looks noticeably smaller.
     */
    links: [
      {
        label: "Download on the App Store",
        href: "https://apps.apple.com/sa/app/id6738043230",
        badge: { src: "/images/badge-app-store.svg", width: 120, height: 40 },
      },
      {
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.waie.aldrees.mobile",
        badge: { src: "/images/badge-google-play.png", width: 155, height: 60 },
      },
    ],

    /*
     * TODO(ryan): fill any of the fields below and the detail page at
     * /work/aldrees switches on automatically — the card grows a "Read case
     * study" link, and each section appears only once it has content.
     *
     *   problem:      what the product needed to solve
     *   solution:     what you built
     *   architecture: how it was structured
     *   challenges:   string[]
     *   results:      string[]  (confirmed outcomes only)
     *   screenshots:  Screenshot[]  (real captures)
     *   links:        store listings, write-ups
     *
     * The card also stays image-free until a genuine screenshot is added.
     */
  },
  {
    slug: "inventory",
    name: "Aldrees Inventory Scanner",
    tagline:
      "Offline-first barcode scanner for physical asset counts across Aldrees warehouses.",
    category: "Mobile Application",
    role: "Mobile Team Lead",
    platforms: ["Android", "iOS"],
    technologies: [
      "Flutter",
      "Riverpod",
      "Drift (SQLite)",
      "REST APIs",
      "Background sync",
      "OIDC sign-in",
      "Arabic / English",
    ],
    image: {
      src: "/images/inventory-app.webp",
      alt: "Key art for the Aldrees Inventory Scanner: three phones showing the sign-in screen, the side menu with a pending-scans badge, and the Asset Inventory home screen.",
    },
    problem:
      "Warehouse staff count assets against a frozen stock document, scanning barcodes in places where the signal is poor or missing. The first version needed a live connection for every scan, so a dropped connection meant lost work, and each count was only as reliable as the network.",
    solution:
      "An internal Flutter app that stores every scan on the device first and uploads it afterwards. Counters pick a division and a freeze document, scan items with the camera, and see each item's status the moment it is scanned, tallied as pending, synced, duplicate, unknown, deleted asset or failed. Discrepancy and scanned-item reports can be exported as PDF. The interface works in English and Arabic.",
    architecture:
      "Feature-sliced Flutter with Riverpod for state. Scans land in a local Drift/SQLite database and move through a sync outbox: pending, in flight, acknowledged or failed. A sync engine uploads them in batches with backoff, from the scan screen and from a background task. Sign-in goes through the shared Aldrees identity package, with two-factor, so the app holds no login code of its own. A version gate checks for mandatory updates at launch.",
    challenges: [
      "Making a scan safe the instant it happens: stored locally, owned by the counter who made it, and never dropped when the network is.",
      "Uploading in batches that can be retried without double-counting, with backoff when the server or network refuses.",
      "Keeping counts correct when the same freeze number exists in more than one division.",
      "Replacing the app's own login with the company-wide Aldrees sign-in, without breaking devices already in the field.",
    ],
    screenshots: [
      {
        src: "/images/inventory-login.webp",
        alt: "Aldrees Inventory sign-in screen with username and password fields and a language switch in the top corner.",
      },
      {
        src: "/images/inventory-home.webp",
        alt: "Home screen titled Asset Inventory with two large blue tiles: Inventory and Item Information Search.",
      },
      {
        src: "/images/inventory-select.webp",
        alt: "Select inventory screen listing a freeze document with its branch and warehouse, and a Start scanning button. Assigned user numbers are blurred.",
      },
      {
        src: "/images/inventory-scan.webp",
        alt: "Scan screen showing the freeze document, the last sync time with a Sync now button, a total with pending, synced, duplicate, unknown, deleted-asset and failed counts, Scan and Enter Manually buttons, and one scanned barcode marked Unknown.",
      },
      {
        src: "/images/inventory-menu.webp",
        alt: "Side menu with a Pending badge showing unsynced scans, a Reports submenu, Change Language and Logout, and the app version at the bottom.",
      },
      {
        src: "/images/inventory-item.webp",
        alt: "Item Information Search screen with a barcode icon and a Scan button.",
      },
    ],
    /*
     * Internal tool, not in a public store, so there are no store links.
     * No impact metric: none has been confirmed.
     */
  },
];

/** A case study earns a detail page once it has narrative content. */
export function hasDetail(study: CaseStudy): boolean {
  return Boolean(
    study.problem ||
      study.solution ||
      study.architecture ||
      study.challenges?.length ||
      study.results?.length ||
      study.screenshots?.length
  );
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((s) => s.slug === slug);
}

/** Studies with a detail page — drives generateStaticParams. */
export const detailedCaseStudies = caseStudies.filter(hasDetail);
