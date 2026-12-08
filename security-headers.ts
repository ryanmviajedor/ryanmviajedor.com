/**
 * Content Security Policy for the production build.
 *
 * `script-src` allows 'unsafe-inline' because TanStack Start injects inline
 * hydration/bootstrap scripts, and the pages are prerendered static HTML so
 * per-request nonces are not available. This site has no user input, no
 * authentication, no third-party scripts and no user-generated content, so
 * there is no injection surface to speak of. Revisit if it ever accepts input.
 *
 * The Google Fonts entries are for the subsetted Material Symbols icon font;
 * Plus Jakarta Sans is self-hosted via @fontsource and needs no exception.
 *
 * @vercel/analytics loads /_vercel/insights/script.js and beacons to
 * /_vercel/insights/*, both same-origin, so no analytics exception is needed.
 */
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

export const securityHeaders = {
  "Content-Security-Policy": csp,
  /* Redundant with frame-ancestors, kept for browsers that predate CSP3. */
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": [
    "camera=()",
    "microphone=()",
    "geolocation=()",
    "payment=()",
    "usb=()",
    "interest-cohort=()",
  ].join(", "),
  "Cross-Origin-Opener-Policy": "same-origin",
  "Cross-Origin-Resource-Policy": "same-origin",
  "X-DNS-Prefetch-Control": "on",
  /* Vercel already sends HSTS; restated so it survives a host change. */
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
};
