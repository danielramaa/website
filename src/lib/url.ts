/** True for links that leave the site (http/https), which open in a new tab. mailto: and internal paths are not external. */
export function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}
