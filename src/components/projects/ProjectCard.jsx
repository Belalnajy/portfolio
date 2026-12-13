'use client';
import { useTranslation } from 'react-i18next';
import DeviceFrame, { frameKind, hostOf } from '../DeviceFrame';
import ProjectKindLabel from '../ProjectKindLabel';
import ProjectReactions from '../engage/ProjectReactions';
import { useTilt } from '../../lib/use-tilt';
import { TechMark } from './tech';
import { M_FLUSH_FRAME } from './shared';

/**
 * One project in the /work archive grid.
 *
 * The whole card opens the details sheet, through one real button: the
 * title. Its ::after stretches over the card, so a click anywhere still
 * works, while keyboard and screen-reader users get a named, focusable
 * control. With a mouse the card is a small stage (useTilt): it turns a few
 * degrees towards the pointer, the cover lifts off it and a band of light
 * crosses the screen; keyboard focus lifts the cover the same way. On touch
 * screens it is a flat .m-card-flush that answers a press.
 *
 * Every card has the same skeleton, so a row of them lines up: cover,
 * industry, title (two lines), description (two lines), then the optional
 * labels, the stack and the reactions pinned to the bottom.
 *
 * - `index`: its place in the freshly loaded page, for the entrance stagger.
 */
const ProjectCard = ({ project, index = 0, onClick, headingAs: CardHeading = 'h3' }) => {
  const { t } = useTranslation();
  // The phone's own tilt is left to the featured scenes: a grid of cards all
  // swaying together is noise.
  const tilt = useTilt({ gyro: false, ease: 0.14 });

  return (
    <div ref={tilt} className="pj-card group h-full" style={{ '--pj-card-i': Math.min(index, 8) }}>
      <div className="pj-card-plane tilt-surface press focus-card relative flex flex-col h-full rounded-2xl glass-card bg-[rgb(var(--background))] cursor-pointer m-card-flush">
        {/* The screen fills the card's width: a thin margin, no letterbox.
            On phones it runs flush to the card's edges. */}
        <div className="pj-card-media p-3 pb-0 max-md:p-0">
          <DeviceFrame
            src={project.image}
            alt={project.title}
            kind={frameKind(project.image, project.mockups)}
            host={hostOf(project.live)}
            // A third of the 1152px column from 1280, half of the container
            // from 768, all of it below; less the gutters (the screen is flush
            // to the card on phones).
            sizes="(min-width: 1280px) 344px, (min-width: 768px) 452px, calc(100vw - 40px)"
            className={M_FLUSH_FRAME}
            glare
            alignBar
          />
        </div>

        <div className="p-5 md:px-6 md:pt-5 md:pb-4 flex flex-col flex-grow text-start">
          <p className="pj-card-eyebrow mb-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgb(var(--accent))]">
            {t(`projects.industries.${project.industry}`)}
          </p>
          <CardHeading id={`card-title-${project.slug}`} className="mb-2 min-h-[2lh] font-display text-xl font-bold leading-snug text-balance text-[rgb(var(--foreground))] transition-colors group-hover:text-[rgb(var(--primary))]">
            {/* Two lines, kept even by a one-line title, so the descriptions
                of a row start on the same line. */}
            <button
              type="button"
              onClick={() => onClick(project)}
              className="line-clamp-2 text-start rounded-md after:absolute after:inset-0 after:z-30 after:content-[''] after:rounded-2xl focus-visible:outline-none">
              {project.title}
            </button>
          </CardHeading>

          {/* No flex-grow here: a clamped paragraph taller than its two lines
              shows the third line under the ellipsis. The footer's mt-auto
              keeps the rows aligned instead. */}
          <p className="mb-5 text-sm leading-relaxed text-[rgb(var(--muted-foreground))] line-clamp-2">
            {project.description}
          </p>

          <div className="mt-auto">
            {/* One concrete outcome, so the card says what the project did
                and not only what it was built with. Training, event and
                learning work is labelled, not passed off as client work. */}
            {(project.impact || project.kind) && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {project.impact && (
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[rgb(var(--muted))]/40 text-[rgb(var(--muted-foreground))] border border-[rgb(var(--border))]">
                    {project.impact}
                  </span>
                )}
                <ProjectKindLabel kind={project.kind} />
              </div>
            )}
            {/* The stack as marks only, and the sign that the card opens. */}
            <div className="flex items-center gap-3 pt-4 border-t border-[rgb(var(--border-subtle))] pointer-events-none">
              <div className="flex flex-wrap items-center gap-3 min-w-0">
                {project.tags.slice(0, 6).map((tech) => (
                  <TechMark key={tech} tech={tech} className="text-lg opacity-70 group-hover:opacity-100 transition-opacity" />
                ))}
                {project.tags.length > 6 && (
                  <span className="text-xs text-[rgb(var(--muted-foreground))] flex items-center font-medium" dir="ltr">
                    +{project.tags.length - 6}
                  </span>
                )}
              </div>
              <span aria-hidden="true" className="pj-card-open ms-auto shrink-0 inline-flex items-center justify-center size-8 rounded-full border border-[rgb(var(--border-subtle))] text-[rgb(var(--muted-foreground))]">
                <svg viewBox="0 0 16 16" className="size-3.5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 11 11 5M6 5h5v5" />
                </svg>
              </span>
            </div>
            {/* Reactions in their own quiet row, above the card's stretched
                title button (z-40). */}
            <ProjectReactions slug={project.slug} title={project.title} describedBy={`card-title-${project.slug}`} className="mt-1 -mb-1" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
