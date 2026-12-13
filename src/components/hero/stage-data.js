import { CASE_STUDIES } from '../../lib/case-studies';
import { hostOf } from '../../lib/device-frame';

/**
 * What the hero's work stage shows (HeroStage.jsx): for each of the four
 * flagship projects, one wide screen in the main frame, its phone capture in
 * front, and two more screens further back.
 *
 * The slugs are the first four of FEATURED_ORDER in Projects.jsx (the scenes
 * right under the hero), in reverse: the list opens on Indstrz, so the stage
 * opens on the fourth and reaches Indstrz last, and a visitor scrolling down
 * from the hero does not meet the picture they have just seen. Change the
 * two lists together. Names, links and hosts come from the registry
 * (src/lib/case-studies.js) and the wording from `projects.items.<slug>` in
 * the locale files, so nothing about a project is typed here except which of
 * its pictures goes where.
 *
 * Every picture already exists in public/covers or public/gallery. Sizes are
 * written out (covers are 1920×1000, wide gallery screens 1440×900, phone
 * captures 780×1688) so the home page does not have to load gallery-meta.js,
 * which the case-study pages keep to themselves. `tone` is the picture's
 * dominant colour: the frame is painted with it until the picture arrives.
 * `bare` marks a composed mockup, framed without a browser bar, as
 * DeviceFrame does.
 */
const cover = (src, tone, bare = false) => ({ src, w: 1920, h: 1000, tone, bare });
const wide = (src, tone, bare = false) => ({ src, w: 1440, h: 900, tone, bare });
const phone = (src, tone) => ({ src, w: 780, h: 1688, tone });

const SCREENS = {
  indstrz: {
    main: cover('/covers/indstrz.webp', '#17120d'),
    phone: phone('/gallery/indstrz-b-m.webp', '#15110c'),
    back: wide('/gallery/indstrz-b-d1.webp', '#ffffff'),
    far: wide('/gallery/indstrz-b-d3.webp', '#ffffff'),
  },
  oxgym: {
    main: wide('/gallery/oxgym-b-d3.webp', '#0f0d0d'),
    phone: phone('/gallery/oxgym-m.webp', '#0e0e10'),
    back: wide('/gallery/oxgym-d1.webp', '#f4f2ef'),
    far: wide('/gallery/oxgym-d4.webp', '#f4f2ef'),
  },
  medicta: {
    main: cover('/covers/medicta.webp', '#111c1f', true),
    phone: phone('/gallery/medicta-m.webp', '#f7f9fa'),
    back: wide('/gallery/medicta-d3.webp', '#12292b', true),
    far: wide('/gallery/medicta-d2.webp', '#12292b', true),
  },
  bilqalam: {
    main: cover('/covers/bilqalam.webp', '#1d5b4e'),
    phone: phone('/gallery/bilqalam-b-m.webp', '#1c5a4d'),
    back: wide('/gallery/bilqalam-b-d2.webp', '#fbf3d6'),
    far: wide('/gallery/bilqalam-b-d3.webp', '#1b6a56'),
  },
};

export const STAGE_SLUGS = ['bilqalam', 'medicta', 'oxgym', 'indstrz'];

export const STAGE_PROJECTS = STAGE_SLUGS.map((slug) => ({
  slug,
  name: CASE_STUDIES[slug].name,
  host: hostOf(CASE_STUDIES[slug].liveUrl),
  href: `/case-study/${slug}`,
  ...SCREENS[slug],
}));
