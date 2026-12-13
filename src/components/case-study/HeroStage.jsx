'use client';
import DeviceFrame, { frameKind } from '../DeviceFrame';
import { galleryMeta } from '../../lib/gallery-meta';
import { useTilt } from '../../lib/use-tilt';
import { ShotLink, Zoom } from './Showcase';

/**
 * The opening composition: the project's real screens as objects in space
 * (styles: "The opening stage" in globals.css).
 *
 * - The cover, in the frame every list shows it in, is the plane everything
 *   else stands around. It is in the flow, so its fixed-ratio frame reserves
 *   the stage's height before any image arrives; it is the page's LCP image
 *   (the only one preloaded) and carries the `cover-<slug>` view-transition
 *   name, so the screen still travels here from the row that linked to it.
 * - `back`: a second desktop screen from the gallery, set back behind the
 *   cover. From 768px only: a phone gets fewer layers.
 * - `phone`: the phone capture, standing in front of the cover's corner.
 * - A few of the brand's modules as copper plates at different depths.
 *
 * The extra screens and the plates are decoration (the gallery shows the
 * same screens with their descriptions), so they are hidden from assistive
 * technology. They load lazily; a hidden layer is never requested.
 *
 * A study with no gallery has only this picture, so there the cover is also
 * the way to see it large: `zoom` ({ label, onOpen }) makes the frame a link
 * that opens the lightbox (and, without JavaScript, the full-size file), and
 * the cover is shown in its own shape (`natural`) rather than letterboxed
 * into the cover ratio. `sizes` is the cover's rendered width. Without a
 * `host` the frame's empty address pill is not drawn.
 *
 * The stage follows the pointer anywhere on the page (the tilt of the phone
 * where the browser reports it) through useTilt, and settles into its pose
 * with CSS keyframes from the first paint, so nothing waits for JavaScript.
 */
const HeroStage = ({ slug, image, alt, mockups, host, back, phone, sizes, natural = false, zoom }) => {
  const ref = useTilt({ ease: 0.07, scope: 'window' });
  const cover = (
    <DeviceFrame
      src={image}
      alt={alt}
      kind={frameKind(image, mockups)}
      host={host}
      ratio={natural ? 'natural' : undefined}
      sizes={sizes}
      // The page's LCP element: the one image this page preloads.
      preload
      style={{ viewTransitionName: `cover-${slug}` }}
      className="rounded-2xl"
    />
  );
  return (
    <div ref={ref} className={`cs-stage stage-3d ${host ? '' : 'cs-nohost'}`}>
      <div className="cs-stage-scroll">
        <div className="cs-stage-surface">
          <span aria-hidden="true" className="cs-stage-glow" />
          {back && (
            <div aria-hidden="true" className="cs-layer cs-layer-back max-md:hidden">
              <DeviceFrame
                src={back}
                alt=""
                kind={frameKind(back, mockups)}
                host={host}
                ratio="natural"
                meta={galleryMeta(back)}
                // 62% of the stage.
                sizes="(min-width: 1280px) 640px, 54vw"
              />
            </div>
          )}
          {/* Behind the cover, by its far top corner. */}
          <span aria-hidden="true" className="cs-plate max-md:hidden end-[5%] -top-[8%]" style={{ '--s': '2.75rem', '--z': -120, '--i': 0 }} />
          <span aria-hidden="true" className="cs-plate max-md:hidden end-[calc(5%+3.4rem)] -top-[8%]" data-ghost="" style={{ '--s': '2.75rem', '--z': -120, '--i': 1 }} />
          <span aria-hidden="true" className="cs-plate end-[5%] -top-[calc(8%+3.4rem)] max-md:-top-5 max-md:end-[8%]" style={{ '--s': '2.75rem', '--z': -120, '--i': 2 }} />
          <div className="cs-layer-cover">
            {zoom ? (
              <ShotLink
                shot={{ src: image }}
                onActivate={zoom.onOpen}
                aria-label={zoom.label}
                className="cs-solo group relative block rounded-2xl">
                {cover}
                <Zoom />
              </ShotLink>
            ) : (
              cover
            )}
          </div>
          {/* In front, by the near bottom corner, opposite the phone. */}
          <span aria-hidden="true" className="cs-plate -start-[2.5%] bottom-[9%] max-md:-start-1 max-md:bottom-[12%]" style={{ '--s': '2rem', '--z': 90, '--i': 3 }} />
          <span aria-hidden="true" className="cs-plate max-md:hidden start-[calc(-2.5%+2.5rem)] bottom-[calc(9%-2.5rem)]" data-ghost="" style={{ '--s': '2rem', '--z': 90, '--i': 4 }} />
          {phone && (
            <div aria-hidden="true" className="cs-layer cs-layer-phone">
              <DeviceFrame
                src={phone}
                alt=""
                kind="phone"
                ratio="natural"
                meta={galleryMeta(phone)}
                sizes="(min-width: 1280px) 185px, (min-width: 768px) 16vw, 23vw"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroStage;
