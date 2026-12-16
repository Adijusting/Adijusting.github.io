/**
 * Where the site is published, with a trailing slash. index.html receives it at build time
 * (%SITE_URL%) for canonical, og:url and og:image, and vite derives the asset base from it,
 * so this is the only place the origin is written down.
 */
export const siteUrl = "https://adijusting.github.io/portfolio/";
