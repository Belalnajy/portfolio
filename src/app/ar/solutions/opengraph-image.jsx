import { pageOgImage, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/og';

export const alt = 'What Belal Nagy builds: online learning platforms, gym systems and medical booking apps';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return pageOgImage(
    'What do you need built?',
    'An online learning platform, a gym management system, a medical booking app, or a stuck project taken over.',
    { eyebrow: 'SOLUTIONS · BELALNAGY.COM', titleSize: 88 },
  );
}
