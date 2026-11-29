/** Production URL, used for canonical links, Open Graph and the sitemap. */
export const SITE_URL = 'https://danielramaa.com';

/** Brand shown in the header and footer. */
export const SITE_NAME = 'danielramaa';

/** og:site_name (the person's name, not the brand). */
export const OG_SITE_NAME = 'Daniel Rama';

export const DEFAULT_TITLE = 'danielramaa';

export const DEFAULT_DESCRIPTION =
  'Personal website of Daniel Rama, Informatics and Computing Engineering student at FEUP.';

/**
 * Open Graph / Twitter image: a stable file in static/ (JPEG, never AVIF/WebP, which many crawlers
 * do not read), always referenced with an absolute URL. Generated from src/lib/assets/profile.webp
 * (600x600, cover) with sharp; regenerate it if the photo changes.
 */
export const OG_IMAGE = {
  url: `${SITE_URL}/og.jpg`,
  type: 'image/jpeg',
  width: 600,
  height: 600,
  alt: 'Daniel Rama'
} as const;

/** Pages listed in sitemap.xml (fixed list; add new pages here). Pages with noindex are never listed. */
export const SITEMAP_PATHS = ['/', '/projects/', '/cv/'] as const;
