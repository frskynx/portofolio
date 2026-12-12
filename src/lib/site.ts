/**
 * Single source of truth for production-absolute URLs and site identity.
 * Keeps canonical, Open Graph and JSON-LD links stable across renders.
 */
export const SITE_URL = 'https://thanosproject.web.id';
export const SITE_NAME = 'Fariski';
export const SITE_TITLE = 'Fariski — Web Developer';
export const SITE_LOCALE = 'en_US';
export const SITE_LANGUAGE = 'en';

/** A real file in `public/` used as the default social preview image. */
export const DEFAULT_OG_IMAGE = '/assets/projects/ngolabor/cover.webp';
export const DEFAULT_OG_IMAGE_ALT =
  'Ngolabor, a Central Java community-organization information system built by Fariski, shown on its executive dashboard';

export const PERSON = {
  name: 'Fariski Nurrohman',
  alternateName: 'Fariski',
  jobTitle: 'Backend and Full-stack Web Developer',
  email: 'fariski.nurrohman@hotmail.com',
  region: 'Central Java',
  country: 'ID',
  alumniOf: 'Universitas Amikom Yogyakarta',
  github: 'https://github.com/frskynx',
  linkedin: 'https://www.linkedin.com/in/fariski-nurrohman',
};

/** Absolute URL for a site-relative path, using the production origin. */
export const absoluteUrl = (path: string) => new URL(path, `${SITE_URL}/`).href;
