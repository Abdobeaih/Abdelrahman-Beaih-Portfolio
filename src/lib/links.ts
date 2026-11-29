import { profile } from '../data/cv';

export const mailtoHref = `mailto:${profile.email}`;

// Resume target
export const resumeHref =
  profile.resumeUrl ||
  `mailto:${profile.email}?subject=${encodeURIComponent('Resume request — Abdelrahman Beaih')}`;

export const resumeIsExternal = Boolean(profile.resumeUrl);

export const telHref = `tel:${profile.phoneE164}`;
