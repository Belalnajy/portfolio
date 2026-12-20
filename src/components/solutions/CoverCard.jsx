'use client';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import Reveal from '../Reveal';
import DeviceFrame, { frameKind, hostOf } from '../DeviceFrame';
import ProjectKindLabel from '../ProjectKindLabel';
import { revealDelay } from '../../lib/motion';
import { M_FLUSH_FRAME } from '../projects/shared';

/**
 * A project's cover as a card that leads somewhere: a case study (the proof
 * on a solution page) or a solution page (the index). The cover stands in
 * the frame every list shows it in, then a title, one line and the way in.
 * The same surface as the /work cards, without their details sheet and
 * reactions: here a card has one job.
 *
 * The whole card is the link, through the title: its ::after covers the
 * card, so a click anywhere works while keyboard and screen-reader users get
 * one named link (`focus-card` draws the ring round the card). Training
 * work is labelled as on every other surface (ProjectKindLabel).
 *
 * - `project`: `{ image, mockups, liveUrl, kind }` from the registry: the
 *   picture, and what kind of work it was. With `meta` the picture is a
 *   gallery screen, not the cover: it carries its own size and placeholder,
 *   and fills the cover's box from its top (a 16:10 capture loses its last
 *   rows) so the card keeps the shape of its neighbours.
 * - `title`, `line`, `cta`: the wording, in the page's language.
 * - `href`: where the card leads; `onOpen`: called on a click (analytics).
 * - `sizes`: the rendered width of the picture, for next/image.
 * - `preload`: for the one card whose picture is the page's largest paint.
 * - `rise`: for cards in the first screen (see Reveal): they move into place
 *   without fading, so they are painted before any JavaScript runs.
 * - `className`: the card's own box (its width in a phone rail).
 */
const CoverCard = ({ project, title, line, href, cta, onOpen, index = 0, sizes, preload = false, rise = false, headingAs: Heading = 'h3', className = '' }) => {
  const { i18n } = useTranslation();
  const Arrow = i18n.language === 'ar' ? FaArrowLeft : FaArrowRight;

  return (
    <Reveal
      as="li"
      y={rise ? 16 : 20}
      delay={revealDelay(index)}
      rise={rise}
      className={`sol-card group focus-card press relative flex flex-col h-full rounded-2xl glass-card m-card-flush text-start ${className}`}>
      <div className="p-3 pb-0 max-md:p-0">
        {/* Decorative here: the title beside it names the project. */}
        <DeviceFrame
          src={project.image}
          alt=""
          kind={frameKind(project.image, project.mockups)}
          host={hostOf(project.liveUrl)}
          sizes={sizes}
          preload={preload}
          meta={project.meta}
          // DeviceFrame would show a capture this far from the cover's
          // ratio whole, on a backdrop; here it is one card in a row.
          imageClassName={project.meta ? 'object-cover! object-top!' : ''}
          className={M_FLUSH_FRAME}
          alignBar
        />
      </div>
      <div className="p-5 md:px-6 md:py-5 flex flex-col flex-grow">
        <Heading className="mb-2 font-display text-xl font-bold leading-snug text-[rgb(var(--foreground))] transition-colors group-hover:text-[rgb(var(--primary))] rtl:leading-[1.6]">
          <Link
            href={href}
            onClick={onOpen}
            className="rounded-md after:absolute after:inset-0 after:z-10 after:content-[''] after:rounded-2xl focus-visible:outline-none">
            {title}
          </Link>
        </Heading>
        <p className="mb-5 text-sm leading-relaxed text-[rgb(var(--muted-foreground))] max-md:text-[0.9375rem]">{line}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 border-t border-[rgb(var(--border-subtle))]">
          <ProjectKindLabel kind={project.kind} />
          {/* The link is the title; this only shows where the card goes. */}
          <span
            aria-hidden="true"
            className="ms-auto inline-flex items-center gap-2 min-h-6 text-sm font-semibold text-[rgb(var(--primary))]">
            {cta}
            <Arrow className="sol-card-arrow text-xs" />
          </span>
        </div>
      </div>
    </Reveal>
  );
};

export default CoverCard;
