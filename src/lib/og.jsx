import path from 'node:path';
import sharp from 'sharp';
import { ImageResponse } from 'next/og';
import { BLOG_POSTS } from './blog';
import { FACTS } from './facts';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

// Ink + copper, same as the site. The default OG font has no Arabic glyphs:
// Arabic text is set with sharp instead (arabicName below, and the case-study
// cards in og-case-study.jsx).
export const INK = '#0B0F14';
export const SURFACE = '#121821';
export const COPPER = '#C87F1E';
export const TEXT = '#E8EDF2';
export const MUTED = '#93A1B0';

/*
 * His real photo on the share cards. Answer engines and link previews that
 * illustrate "Belal Nagy" otherwise pick a face from a name search, and at
 * least one other person online has the same name. Satori cannot read WebP,
 * so the portrait is converted with sharp to a JPEG data URL, once per build
 * process (every card that needs it shares the promise).
 */
const PORTRAIT = path.join(process.cwd(), 'public/portrait.webp');
// Cairo Bold, SIL Open Font License (src/assets/og/OFL.txt).
const CAIRO = path.join(process.cwd(), 'src/assets/og/Cairo-Bold.ttf');

// The full portrait (866×1023) scaled to the card's height.
const PHOTO_H = 630;
const PHOTO_W = Math.round((PHOTO_H * 866) / 1023);
// A square around the face, for the small avatar on the page cards.
const FACE = { left: 230, top: 90, width: 460, height: 460 };
const AVATAR = 84;

const jpegDataUrl = async (pipeline) =>
  `data:image/jpeg;base64,${(await pipeline.jpeg({ quality: 84, mozjpeg: true }).toBuffer()).toString('base64')}`;

let photoPromise;
const portraitPhoto = () =>
  (photoPromise ??= jpegDataUrl(sharp(PORTRAIT).resize(PHOTO_W, PHOTO_H, { fit: 'cover', position: 'top' })));

let facePromise;
const portraitFace = () =>
  (facePromise ??= jpegDataUrl(sharp(PORTRAIT).extract(FACE).resize(AVATAR * 2, AVATAR * 2)));

/**
 * «بلال ناجي» as an image: Satori lays Arabic out left to right, so the line
 * is set by sharp (Pango, real shaping and bidi) in Cairo, as the case-study
 * cards do. Null if Pango is not available; the card then simply has no
 * Arabic line instead of failing the build.
 */
const arabicName = async (size, colour) => {
  try {
    const png = await sharp({
      text: {
        text: `<span size="${size * 1024}" foreground="${colour}">بلال ناجي</span>`,
        font: `Cairo Bold ${size}`,
        fontfile: CAIRO,
        dpi: 72,
        rgba: true,
      },
    })
      .png()
      .toBuffer({ resolveWithObject: true });
    return { src: `data:image/png;base64,${png.data.toString('base64')}`, width: png.info.width, height: png.info.height };
  } catch (error) {
    console.warn(`[og] Arabic name left off the share card: ${error.message}`);
    return null;
  }
};

/** A photo inside a card is several hundred KB as a full-colour PNG; 256 colours keep it sharp and small. */
const quantised = async (response) => {
  const png = await sharp(Buffer.from(await response.arrayBuffer()))
    .png({ palette: true, colours: 256, dither: 0.6, effort: 8 })
    .toBuffer();
  return new Response(png, {
    headers: { 'Content-Type': 'image/png', 'Cache-Control': response.headers.get('Cache-Control') ?? 'public, max-age=0' },
  });
};

/**
 * The site-wide share card served at /og.png (the home pages and every page
 * that has no card of its own): his name, in English and Arabic, beside his
 * portrait. Rendered at build time from FACTS, so the numbers on it move with
 * the site; the old static PNG was still saying 31 projects.
 */
export const siteOgImage = async () => {
  const [photo, arName] = await Promise.all([portraitPhoto(), arabicName(46, MUTED)]);
  const response = new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: `linear-gradient(135deg, ${SURFACE} 0%, ${INK} 60%)`,
          color: TEXT,
          fontFamily: 'sans-serif',
        }}>
        <img
          src={photo}
          width={PHOTO_W}
          height={PHOTO_H}
          style={{ position: 'absolute', right: 0, top: 0, width: PHOTO_W, height: PHOTO_H }}
        />
        {/* The photo's left edge melts into the card. */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            width: PHOTO_W,
            height: PHOTO_H,
            display: 'flex',
            background: `linear-gradient(90deg, ${INK} 0%, rgba(11,15,20,0.55) 22%, rgba(11,15,20,0) 48%)`,
          }}
        />
        <div style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: 8, background: COPPER, display: 'flex' }} />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: 720,
            height: '100%',
            padding: '0 0 0 80px',
          }}>
          <div style={{ width: 96, height: 12, borderRadius: 6, background: COPPER, display: 'flex', marginBottom: 40 }} />
          <div style={{ display: 'flex', fontSize: 108, fontWeight: 800, lineHeight: 1, letterSpacing: -2 }}>
            <span style={{ color: '#FFFFFF' }}>Belal</span>
            <span style={{ color: '#EFC88E', marginLeft: 28 }}>Nagy</span>
          </div>
          {arName && (
            <img
              src={arName.src}
              width={arName.width}
              height={arName.height}
              style={{ width: arName.width, height: arName.height, marginTop: 14 }}
            />
          )}
          <div style={{ display: 'flex', fontSize: 46, fontWeight: 700, color: MUTED, marginTop: arName ? 14 : 28 }}>
            Full-Stack Developer · Egypt
          </div>
          <div
            style={{
              display: 'flex',
              alignSelf: 'flex-start',
              marginTop: 44,
              padding: '16px 32px',
              borderRadius: 22,
              border: `2px solid ${COPPER}88`,
              background: '#1E1B17',
              fontSize: 40,
              fontWeight: 800,
            }}>
            <span style={{ color: COPPER }}>{FACTS.projects}</span>
            <span style={{ marginLeft: 14 }}>projects for</span>
            <span style={{ color: COPPER, marginLeft: 14 }}>{FACTS.clients}</span>
            <span style={{ marginLeft: 14 }}>clients</span>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
  return quantised(response);
};

/**
 * Share card for a top-level page: same ink-and-copper frame as the case
 * studies, with the page title doing the talking. Latin copy only — the
 * default OG font carries no Arabic glyphs, so /ar pages reuse these cards.
 */
export const pageOgImage = async (title, subtitle, { eyebrow = 'BELALNAGY.COM', titleSize = 96 } = {}) => {
  const face = await portraitFace();
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: `linear-gradient(135deg, ${INK} 0%, ${SURFACE} 100%)`,
          color: TEXT,
          fontFamily: 'sans-serif',
        }}>
        <div style={{ width: 18, height: '100%', background: COPPER, display: 'flex' }} />
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '64px 72px',
          }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div
              style={{
                fontSize: 22,
                letterSpacing: 6,
                color: COPPER,
                fontWeight: 700,
                marginBottom: 28,
                display: 'flex',
              }}>
              {eyebrow}
            </div>
            <div style={{ fontSize: titleSize, fontWeight: 800, lineHeight: 1.05, display: 'flex' }}>
              {title}
            </div>
            <div
              style={{
                fontSize: 32,
                color: MUTED,
                marginTop: 26,
                lineHeight: 1.35,
                display: 'flex',
                maxWidth: 980,
              }}>
              {subtitle}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <div style={{ fontSize: 30, fontWeight: 700, display: 'flex' }}>Belal Nagy</div>
              <div style={{ fontSize: 22, color: MUTED, display: 'flex' }}>
                Software Engineer · Full-Stack Developer
              </div>
            </div>
            {/* His face next to his name, so a preview of any page shows who wrote it. */}
            <img
              src={face}
              width={AVATAR}
              height={AVATAR}
              style={{ width: AVATAR, height: AVATAR, borderRadius: AVATAR / 2, marginLeft: 22, border: `3px solid ${COPPER}` }}
            />
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
};

/**
 * Share card for an article: its English title (the card font has no Arabic
 * glyphs, so /ar articles share it), reading time and tags.
 */
export const blogPostOgImage = (slug) => {
  const post = BLOG_POSTS[slug];
  return pageOgImage(post.en.title, `${post.minutes} min read · ${post.tags.join(' · ')}`, {
    eyebrow: 'ARTICLE · BELALNAGY.COM',
    titleSize: 68,
  });
};
