'use client';
import DeviceFrame, { frameKind, hostOf } from '../DeviceFrame';
import { useTilt } from '../../lib/use-tilt';
import { PHONE_SHOT } from '../projects/shared';

// Half of the 1152px column from 1280, about half the screen from 1024, the
// stage's own width (34rem at most) below that.
const COVER_SIZES = '(min-width: 1280px) 590px, (min-width: 1024px) 48vw, (min-width: 640px) 544px, calc(100vw - 40px)';

/**
 * The picture in a solution page's hero: the proof project's real screen in
 * its frame, standing in space the way a case study opens (the same
 * `.cs-stage` composition and styles as components/case-study/HeroStage.jsx:
 * a resting pose that turns with the pointer or the phone's tilt, the copper
 * light behind it and a few of the brand's modules at depth).
 *
 * Fewer layers than a case study, because here the screen stands beside the
 * headline rather than under it: the cover and, in front of its corner, the
 * project's phone capture. A cover that is a composed mockup (the registry's
 * `mockups`) already shows the project's phones, so there the cover stands
 * alone. The phone and the plates are decoration and hidden from assistive
 * technology; the cover's `alt` says what the picture is.
 *
 * Loading: the cover is the one image the page preloads. From 1024px it is
 * the largest thing in the first screen; on a phone it follows the text and
 * its top is in the first screen, more of it the taller the phone, so on
 * many phones it is the largest paint there too. Measured both ways
 * (Lighthouse, 390x844, where the paragraph is the largest paint), a preload
 * kept to wide screens does not make the phone's LCP any earlier.
 */
const SolutionStage = ({ project, phone, alt }) => {
  const ref = useTilt({ ease: 0.07, scope: 'window' });
  const host = hostOf(project.liveUrl);
  const composed = project.mockups?.includes(project.image);
  return (
    <div ref={ref} className={`sol-stage cs-stage stage-3d ${host ? '' : 'cs-nohost'}`}>
      <div className="cs-stage-scroll">
        <div className="cs-stage-surface">
          <span aria-hidden="true" className="cs-stage-glow" />
          {/* Behind the cover, by its far top corner. */}
          <span aria-hidden="true" className="cs-plate max-md:hidden end-[6%] -top-[9%]" style={{ '--s': '2.25rem', '--z': -120, '--i': 0 }} />
          <span aria-hidden="true" className="cs-plate max-md:hidden end-[calc(6%+2.8rem)] -top-[9%]" data-ghost="" style={{ '--s': '2.25rem', '--z': -120, '--i': 1 }} />
          <span aria-hidden="true" className="cs-plate end-[6%] -top-[calc(9%+2.8rem)] max-md:-top-5 max-md:end-[8%]" style={{ '--s': '2.25rem', '--z': -120, '--i': 2 }} />
          <div className="cs-layer-cover">
            <DeviceFrame
              src={project.image}
              alt={alt}
              kind={frameKind(project.image, project.mockups)}
              host={host}
              sizes={COVER_SIZES}
              preload
              className="rounded-2xl"
            />
          </div>
          {/* In front, by the near bottom corner, opposite the phone. */}
          <span aria-hidden="true" className="cs-plate -start-[3%] bottom-[10%] max-md:start-0 max-md:bottom-[12%]" style={{ '--s': '1.75rem', '--z': 90, '--i': 3 }} />
          {phone && !composed && (
            <div aria-hidden="true" className="cs-layer cs-layer-phone">
              <DeviceFrame
                src={phone}
                alt=""
                kind="phone"
                ratio="natural"
                meta={PHONE_SHOT}
                sizes="(min-width: 1024px) 104px, 128px"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SolutionStage;
