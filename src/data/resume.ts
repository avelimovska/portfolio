import { existsSync } from 'node:fs';
import { profile } from './profile';

// With the PDF in /public the resume buttons download it. Until then a click says "Coming soon".
const file = profile.links.resume;
const ready = existsSync(`public/${file}`);

export const resumeTag = ready ? 'a' : 'button';
export const resumeAttrs = ready
  ? { href: `${import.meta.env.BASE_URL}${file}`, download: true }
  : { type: 'button', 'data-soon': true };
