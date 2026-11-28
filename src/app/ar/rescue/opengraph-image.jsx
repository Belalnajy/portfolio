import { pageOgImage, OG_SIZE, OG_CONTENT_TYPE } from '../../../lib/og';

export const alt = 'Legacy Code Rescue | Belal Nagy takes over websites from a previous developer';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return pageOgImage(
    'Legacy Code Rescue',
    'Developer left and nobody understands the code? I take it over: audit first, stabilize, ship. No costly rewrite.',
  );
}
