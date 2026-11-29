import type { Component } from 'svelte';
// Icons are imported by path (never from the package barrel) so only the icons used are compiled.
// Brand icons come from Tabler (outline, same 24x24 grid and stroke as Lucide); Lucide has no brand icons.
import IconBrandGithub from '@tabler/icons-svelte-runes/icons/brand-github';
import IconBrandLinkedin from '@tabler/icons-svelte-runes/icons/brand-linkedin';
import Mail from '@lucide/svelte/icons/mail';

export const CV_URL = '/cv/daniel-rama-cv.pdf';
/** File name suggested to the browser by the `download` attribute of the CV links. */
export const CV_DOWNLOAD_NAME = 'Daniel Rama - CV.pdf';

/**
 * Props shared by Lucide and Tabler icon components.
 * Lucide sets aria-hidden on its SVGs but Tabler does not, so callers pass aria-hidden="true"
 * (the icons are decorative: the link always has a visible label or an aria-label).
 */
export type IconComponent = Component<{
  class?: string;
  size?: number | string;
  'aria-hidden'?: boolean | 'true' | 'false';
}>;

export interface IconLinkData {
  label: string;
  href: string;
  icon: IconComponent;
}

const GITHUB: IconLinkData = {
  label: 'GitHub',
  href: 'https://github.com/danielramaa',
  icon: IconBrandGithub,
};

const LINKEDIN: IconLinkData = {
  label: 'LinkedIn',
  href: 'https://www.linkedin.com/in/danielramaa/',
  icon: IconBrandLinkedin,
};

const GMAIL: IconLinkData = {
  label: 'Gmail',
  href: 'mailto:daniel.morais.rama@gmail.com',
  icon: Mail,
};

export const SOCIAL_LINKS = [GITHUB, LINKEDIN];
export const CONTACT_LINKS = [LINKEDIN, GMAIL];
export const NAVBAR_LINKS = [LINKEDIN, GITHUB, GMAIL];

export const AFFILIATIONS = [
  {
    label: 'Formula Student FEUP',
    href: 'https://formulastudent.fe.up.pt',
    logo: '/logos/formula-student-feup.svg',
    // Logo has white lettering, so it needs a dark background
    bg: 'bg-neutral-900',
  },
  {
    label: 'NIFEUP',
    href: 'https://nifeup.com',
    logo: '/logos/nifeup.png',
    bg: 'bg-white',
  },
] as const;
