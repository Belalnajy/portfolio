"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import Reveal from './Reveal';
import BlockNumber from './BlockNumber';
import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import SectionHeading from "./SectionHeading";
import { useTranslation } from 'react-i18next';

const SERVICE_TITLE = "تصميم وتطوير موقع ويب كامل واحترافي | Full Stack Web";
const KHAMSAT_CATEGORIES = ["جودة الخدمة", "التواصل والمتابعة", "التسليم بالموعد"];

// The rating chips come from the freelance platforms in Arabic; the English UI shows
// their meaning rather than a script most visitors there cannot read.
const CATEGORY_EN = {
  'جودة الخدمة': 'Service quality',
  'التواصل والمتابعة': 'Communication & follow-up',
  'التسليم بالموعد': 'On-time delivery',
  'التسليم في الموعد': 'On-time delivery',
  'الاحترافية بالتعامل': 'Professionalism',
  'جودة العمل المسلّم': 'Quality of delivered work',
  'الخبرة بمجال المشروع': 'Domain expertise',
  'التعامل معه مرّة أخرى': 'Would hire again',
};
const KHAMSAT_PROFILE = "https://khamsat.com/user/belalnajy/reviews";

// Names and the Khamsat service title are typed in whichever script the
// reviewer used, whatever the page language: each sits in a <bdi> marked with
// its own language, so "Salman A." cannot render as ".Salman A" on an Arabic
// page, and an Arabic name is not read with an English voice.
const scriptLang = (text) => (/[\u0600-\u06FF]/.test(text) ? "ar" : "en");

/**
 * `key` maps each entry to its `testimonials.items.<key>` translation, so the
 * order here is free to change without silently re-pairing names and quotes.
 * `date` is an ISO day — the relative label is derived at render time so it
 * never goes stale.
 */
const TESTIMONIALS_CONFIG = [
  { key: 'salman_a', name: "Salman A.", date: '2026-07-14', platform: "Khamsat", link: KHAMSAT_PROFILE },
  { key: 'amsb_a', name: "Amsb A.", date: '2026-06-27', platform: "Khamsat", link: KHAMSAT_PROFILE },
  { key: 'abu_w', name: "Abu W.", date: '2026-05-05', platform: "Khamsat", link: KHAMSAT_PROFILE },
  { key: 'abo_m', name: "Abo M.", date: '2026-04-21', platform: "Khamsat", link: "https://khamsat.com/user/belalnajy/reviews/1095137" },
  { key: 'ahmed_y', name: "Ahmed Y.", date: '2026-04-18', platform: "Khamsat", link: "https://khamsat.com/user/belalnajy/reviews/1094120" },
  {
    key: 'aseel_a',
    name: "أصيل ا.",
    date: '2026-04-18',
    // The Mostaql account is closed, so this one keeps the review and drops
    // the profile link rather than pointing at a dead page.
    platform: null,
    link: null,
    categories: ["الاحترافية بالتعامل", "التواصل والمتابعة", "جودة العمل المسلّم", "الخبرة بمجال المشروع", "التسليم في الموعد", "التعامل معه مرّة أخرى"],
  },
  { key: 'amal_a', name: "أمل ا.", date: '2026-03-18', platform: "Khamsat", link: "https://khamsat.com/user/belalnajy/reviews/1087342" },
  { key: 'ahmed_a', name: "احمد ا.", date: '2026-03-18', platform: "Khamsat", link: "https://khamsat.com/user/belalnajy/reviews/1118973" },
  { key: 'royal_eagles', name: "Royal Eagles L", date: '2026-03-16', platform: "Khamsat", link: "https://khamsat.com/user/belalnajy/reviews/1125347" },
  { key: 'nouf_a', name: "نوف ع.", date: '2026-02-28', platform: "Khamsat", link: "https://khamsat.com/user/belalnajy/reviews/1122834" },
  { key: 'ahmed_e', name: "Ahmed E.", date: '2026-01-18', platform: "Khamsat", link: "https://khamsat.com/user/belalnajy/reviews/1072456" },
];

const Stars = ({ className = '' }) => (
  <span className="flex items-center gap-0.5" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => (
      <FaStar key={i} className={`text-[rgb(var(--accent-vivid))] ${className}`} />
    ))}
  </span>
);

/**
 * One review as a plain card: the phone layout of /testimonials, where every
 * review is listed instead of picked one at a time.
 */
const ReviewCard = ({ item, t }) => (
  <li className="m-card text-start">
    <div className="flex items-center justify-between gap-3 mb-3">
      <span role="img" aria-label={`${item.rating}/5`}>
        <Stars className="text-sm" />
      </span>
      <span className="text-xs text-[rgb(var(--muted-foreground))] whitespace-nowrap">{item.date}</span>
    </div>
    <p className="type-body text-[rgb(var(--foreground))]">{item.text}</p>
    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[rgb(var(--border-subtle))]">
      <span aria-hidden="true" className="shrink-0 w-10 h-10 rounded-full bg-[rgb(var(--primary))]/12 text-[rgb(var(--primary))] flex items-center justify-center font-bold">
        {item.name.charAt(0)}
      </span>
      <div className="min-w-0 flex-1">
        <p dir="auto" className="font-semibold text-[rgb(var(--foreground))] leading-tight text-start">
          <bdi dir="auto" lang={scriptLang(item.name)}>{item.name}</bdi>
        </p>
        {item.role && <p className="text-xs text-[rgb(var(--muted-foreground))] mt-0.5 truncate">{item.role}</p>}
      </div>
      {item.link && (
        <a
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('testimonials.view_review', { platform: item.platform })}
          className="press shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-3 -me-3 text-xs font-semibold text-[rgb(var(--primary))]">
          <span lang="en" className="uppercase tracking-wide">{item.platform}</span>
          <FaExternalLinkAlt aria-hidden="true" className="text-[10px]" />
        </a>
      )}
    </div>
  </li>
);

// A review this long is clamped on phones (with a way to open it), so one
// long card does not make the whole row a screen and a half tall.
const LONG_REVIEW = 300;
// The quote's size follows its length: a one-line review is set like a
// headline, a long one like body text, so every card fills its plate.
const lengthOf = (text) => (text.length < 70 ? 's' : text.length < 240 ? 'm' : 'l');

// The short month names Intl prints for en-US and ar-EG (see formatAbsolute).
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/**
 * `variant="page"`: on /testimonials the page's own h1 and subtitle introduce
 * the reviews, so the section heading is left out (it used to say the same
 * thing twice, one under the other); the rating summary stays. Below md the
 * page lists every review as a card instead of the carousel.
 *
 * The carousel is a native scroller: every review is a card in the server
 * HTML, in a row that snaps card by card, so a swipe, a trackpad, the arrow
 * buttons, the arrow keys and the reviewer picker all move the same scroll
 * position. The depth (the card in the middle forward and lit, its
 * neighbours turned away) is drawn from that scroll position: each slide is
 * told how far it is from the middle (`--p`, `--a`) and the CSS turns its
 * card by that much (`.tm-card` in globals.css). Without script, and under
 * reduced motion, the row is simply flat. It never moves by itself.
 */
const Testimonials = ({ variant = 'section' }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const [activeIndex, setActiveIndex] = useState(0);
  // The long review opened on a phone (its key), if any.
  const [opened, setOpened] = useState(null);
  // Read out after a press of previous, next or a reviewer: the review that
  // took the middle. Scrolling by hand announces nothing.
  const [announcement, setAnnouncement] = useState('');
  // The page is statically prerendered, so "x days ago" can only be resolved on
  // the client. Until then we show the absolute month, which is identical in
  // both renders and never wrong.
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(Date.now());
  }, []);

  const testimonials = useMemo(() => {
    // "Mar 2026" / "مارس 2026", written out rather than asked of
    // toLocaleDateString(): exactly what it printed (month: 'short',
    // year: 'numeric', Western digits in Arabic too), but the first date a
    // page formats makes the browser load its whole calendar data, about
    // 20 ms on a laptop, and this ran while the page was still loading.
    const months = isArabic ? MONTHS_AR : MONTHS_EN;
    const formatAbsolute = (isoDate) => `${months[Number(isoDate.slice(5, 7)) - 1]} ${isoDate.slice(0, 4)}`;

    const formatRelative = (isoDate) => {
      if (now === null) return formatAbsolute(isoDate);

      const days = Math.max(
        1,
        Math.floor((now - new Date(`${isoDate}T00:00:00Z`).getTime()) / 86_400_000),
      );
      if (days < 30) return t('testimonials.time.days', { count: days });

      const months = Math.floor(days / 30);
      if (months < 12) {
        if (months === 1) return t('testimonials.time.month_one');
        // Arabic switches from "أشهر" to "شهراً" at 11.
        return months >= 11
          ? t('testimonials.time.months_many', { count: months })
          : t('testimonials.time.months', { count: months });
      }

      const years = Math.floor(months / 12);
      return years === 1
        ? t('testimonials.time.year_one')
        : t('testimonials.time.years', { count: years });
    };

    const items = t('testimonials.items', { returnObjects: true });

    return TESTIMONIALS_CONFIG.map((conf, index) => ({
      id: index + 1,
      rating: 5,
      company: SERVICE_TITLE,
      categories: KHAMSAT_CATEGORIES,
      ...conf,
      ...(items[conf.key] || {}),
      date: formatRelative(conf.date),
    })).map((item) => ({
      ...item,
      categories: isArabic
        ? item.categories
        : item.categories.map((c) => CATEGORY_EN[c] || c),
    }));
  }, [t, now, isArabic]);

  const count = testimonials.length;
  const trackRef = useRef(null);

  // The card crossing the middle of the row is the current one: a hairline
  // observer down the centre of the scroller, so the state follows the scroll
  // however it was moved.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveIndex(Number(entry.target.dataset.index));
        }
      },
      { root: track, rootMargin: '0px -49.5% 0px -49.5%' },
    );
    [...track.children].forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [count]);

  // The depth. Each slide gets its distance from the middle of the row, in
  // cards: --p signed (negative on the left of the screen, whatever the
  // language), --a the same without the sign. Written at most once a frame
  // while the row is scrolling, from positions measured once per resize;
  // nothing runs while it rests. (A CSS view timeline would do this without
  // script, but it reports no progress in a right-to-left scroller.)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    let centres = [];
    let step = 1;
    let half = 0;
    const last = [];
    const paint = () => {
      frame = 0;
      const left = track.scrollLeft;
      const slides = track.children;
      for (let i = 0; i < slides.length; i += 1) {
        const offset = (centres[i] - left - half) / step;
        // A little play around the middle, so a card that has snapped a
        // pixel off centre still lies flat. Past two cards away it is all
        // the same: turned right away and unlit.
        const away = Math.min(2, Math.max(0, (Math.abs(offset) - 0.05) / 0.95));
        const value = (Math.sign(offset) * away).toFixed(3);
        if (last[i] === value) continue;
        last[i] = value;
        slides[i].style.setProperty('--p', value);
        slides[i].style.setProperty('--a', away.toFixed(3));
      }
    };
    const measure = () => {
      const slides = [...track.children];
      half = track.clientWidth / 2;
      centres = slides.map((slide) => slide.offsetLeft + slide.offsetWidth / 2);
      step = slides.length > 1 ? Math.abs(centres[1] - centres[0]) || 1 : track.clientWidth || 1;
      paint();
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(paint);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    // The first measurement comes from the observer too, once the row is
    // actually laid out: measuring at mount would force the layout of a
    // section the page is still deferring (content-visibility) while it loads.
    const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    if (resize) resize.observe(track);
    else measure();
    return () => {
      track.removeEventListener('scroll', onScroll);
      resize?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count]);

  // Bring a card to the middle. Only the row scrolls, never the page; the
  // slide's own box is measured (the card inside it is the one transformed).
  // Where the last press is heading, until the row has come to rest there:
  // a second press of "next" on the way goes one further, instead of asking
  // for the same card again. Cleared when the scroll actually ends, however
  // long it took (the wrap from the last review back to the first crosses
  // the whole row): on `scrollend`, or, where the browser has no such
  // event, a moment after the last `scroll`.
  const heading = useRef(null);
  const headingTimer = useRef(0);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const arrived = () => {
      clearTimeout(headingTimer.current);
      heading.current = null;
    };
    const settling = () => {
      clearTimeout(headingTimer.current);
      headingTimer.current = setTimeout(arrived, 160);
    };
    const event = 'onscrollend' in window ? 'scrollend' : 'scroll';
    const listener = event === 'scrollend' ? arrived : settling;
    track.addEventListener(event, listener, { passive: true });
    return () => {
      track.removeEventListener(event, listener);
      clearTimeout(headingTimer.current);
    };
  }, []);
  const goTo = (index, { announce = true } = {}) => {
    const track = trackRef.current;
    const slide = track?.children[index];
    if (!slide) return;
    const delta = slide.offsetLeft + slide.offsetWidth / 2 - track.scrollLeft - track.clientWidth / 2;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' });
    // Already there: nothing will scroll, so nothing would clear it.
    if (Math.abs(delta) > 1) {
      heading.current = index;
      // A last resort, should the end of the scroll never be reported.
      clearTimeout(headingTimer.current);
      headingTimer.current = setTimeout(() => {
        heading.current = null;
      }, 5000);
    }
    if (announce) {
      const item = testimonials[index];
      setAnnouncement(`${t('a11y.review_n', { n: index + 1, count })}. ${item.name}: ${item.text}`);
    }
  };
  const from = () => heading.current ?? activeIndex;
  const next = () => goTo((from() + 1) % count);
  const prev = () => goTo((from() - 1 + count) % count);

  // Arrow keys anywhere inside the carousel, in the reading direction.
  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const forward = (event.key === 'ArrowRight') !== isArabic;
    if (forward) next();
    else prev();
  };

  // Keep the phone's reviewer rail on the current review: after a swipe or an
  // arrow the matching chip is scrolled into the middle of the rail. The rail
  // alone moves (never the page), and not on the first render.
  const railRef = useRef(null);
  const railMoved = useRef(false);
  useEffect(() => {
    const rail = railRef.current;
    if (!railMoved.current) {
      railMoved.current = true;
      return;
    }
    if (!rail || rail.offsetParent === null || rail.scrollWidth <= rail.clientWidth) return;
    const chip = rail.children[activeIndex];
    if (!chip) return;
    const railBox = rail.getBoundingClientRect();
    const chipBox = chip.getBoundingClientRect();
    const delta = chipBox.left + chipBox.width / 2 - (railBox.left + railBox.width / 2);
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' });
  }, [activeIndex]);

  const isPage = variant === 'page';
  const pad = (n) => String(n).padStart(2, '0');

  // The rating summary: the section's headline figure, in the block numerals
  // the hero uses for the same score.
  const score = (
    <Reveal y={20} duration={0.5} delay={isPage ? 0 : 0.1} className="tm-score">
      <div className="tm-score-main">
        <span className="sr-only">5.0 / 5</span>
        <BlockNumber value="5.0" height={40} assemble="visible" className="tm-score-number" />
        <span aria-hidden="true" className="tm-score-stars tm-stars" />
      </div>
      <p className="tm-score-stat">
        <span dir="ltr" className="tm-score-value">100%</span>
        <span className="tm-score-label">{t('testimonials.positive_reviews')}</span>
      </p>
      <p className="tm-score-stat">
        <span dir="ltr" className="tm-score-value">{count}</span>
        <span className="tm-score-label">{t('testimonials.reviews_count')}</span>
      </p>
    </Reveal>
  );

  return (
    <section
      id="testimonials"
      className={`${isPage ? 'pt-8 pb-20 max-md:pb-10' : 'm-section m-band sec-plane'} tm-section relative text-start`}
      data-plane={isPage ? undefined : 'light'}>
      <div className="shell relative z-10">
        <div className={`max-w-6xl mx-auto ${isPage ? '' : 'xl:flex xl:items-end xl:justify-between xl:gap-12'}`}>
          {!isPage && (
            <SectionHeading
              className="mb-6 md:mb-8 xl:mb-0 xl:flex-1 xl:min-w-0"
              eyebrow={t('mHome.eyebrow.testimonials')}
              title={t('testimonials.title')}
              subtitle={t('testimonials.subtitle')}
            />
          )}
          {score}
        </div>

        {/* /testimonials on a phone: every review, one under the other. */}
        {isPage && (
          <ul className="md:hidden mt-6 space-y-3">
            {testimonials.map((item) => (
              <ReviewCard key={item.key} item={item} t={t} />
            ))}
          </ul>
        )}

        <Reveal y={20} duration={0.5} delay={0.15}
          className={`mt-8 md:mt-12 max-w-6xl mx-auto ${isPage ? 'max-md:hidden' : ''}`}>
          {/* Arrow keys work from whatever control inside has focus. */}
          <div className="tm-stage" onKeyDown={handleKeyDown}>
            <p className="sr-only" aria-live="polite">{announcement}</p>
            <ul
              ref={trackRef}
              className="tm-track"
              aria-label={t('mHome.eyebrow.testimonials')}>
              {testimonials.map((item, index) => {
                const current = index === activeIndex;
                const long = item.text.length > LONG_REVIEW;
                const open = opened === item.key;
                return (
                  <li
                    key={item.key}
                    data-index={index}
                    data-current={current ? '' : undefined}
                    className="tm-slide">
                    {/* A neighbour comes to the middle when it is clicked; the
                        controls below do the same for the keyboard. */}
                    <figure
                      className="tm-card"
                      data-len={lengthOf(item.text)}
                      onClick={current ? undefined : () => goTo(index, { announce: false })}>
                      <div className="tm-card-top">
                        {/* Five stars as one masked element (.tm-stars), not
                            five icons: there are eleven cards. */}
                        <span role="img" aria-label={`${item.rating}/5`} className="tm-stars" />
                        <span className="tm-card-date">{item.date}</span>
                      </div>

                      <div className="tm-quote">
                        <FaQuoteLeft aria-hidden="true" className={`tm-quote-mark ${isArabic ? '-scale-x-100' : ''}`} />
                        <blockquote>
                          <p id={`tm-text-${item.key}`} data-clamped={long && !open ? '' : undefined}>
                            {item.text}
                          </p>
                        </blockquote>
                        {long && (
                          <button
                            type="button"
                            className="tm-more"
                            aria-expanded={open}
                            aria-controls={`tm-text-${item.key}`}
                            onClick={(event) => {
                              event.stopPropagation();
                              setOpened(open ? null : item.key);
                            }}>
                            {t(open ? 'v3_sections.review_less' : 'v3_sections.review_more')}
                          </button>
                        )}
                      </div>

                      {/* From md only (.tm-chips): phones skip the rating
                          chips, the same three on nearly every review and
                          three rows tall at 390px. */}
                      {item.categories && (
                        <ul className="tm-chips">
                          {item.categories.map((category) => (
                            <li key={category}>{category}</li>
                          ))}
                        </ul>
                      )}

                      <figcaption className="tm-by">
                        <span aria-hidden="true" className="tm-avatar">
                          {item.name.charAt(0)}
                        </span>
                        <span className="tm-by-text">
                          <span className="tm-name">
                            <bdi dir="auto" lang={scriptLang(item.name)}>{item.name}</bdi>
                          </span>
                          <span className="tm-role">{item.role}</span>
                          <span className="tm-service max-md:hidden">
                            <bdi dir="auto" lang={scriptLang(item.company)}>{item.company}</bdi>
                          </span>
                        </span>
                        {item.link && item.link !== '#' && (
                          // An outline button: the page's filled copper is for
                          // its one primary action, getting in touch.
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            // Ten links with the same words: the reviewer's
                            // name tells them apart for a screen reader.
                            aria-label={`${t('testimonials.view_review', { platform: item.platform })}: ${item.name}`}
                            onClick={(event) => event.stopPropagation()}
                            className="tm-link press">
                            <FaExternalLinkAlt aria-hidden="true" className="text-[11px] shrink-0" />
                            <span>{t('testimonials.view_review', { platform: item.platform })}</span>
                          </a>
                        )}
                      </figcaption>
                    </figure>
                  </li>
                );
              })}
            </ul>

            {/* The row follows the document direction: in Arabic "previous"
                is on the right and points right. Between the arrows, the
                position ("03 / 11") and a rule that fills as the reviews go
                by; the reviewer picker below jumps to any of them. */}
            <div className="tm-controls">
              <button type="button" onClick={prev} className="tm-arrow press" aria-label={t('a11y.review_prev')}>
                <FaChevronLeft aria-hidden="true" className={isArabic ? 'rotate-180' : ''} />
              </button>
              <p className="tm-count" aria-hidden="true">
                <span dir="ltr" className="tm-count-now">{pad(activeIndex + 1)}</span>
                <span className="tm-count-bar">
                  <span style={{ transform: `scaleX(${(activeIndex + 1) / count})` }} />
                </span>
                <span dir="ltr">{pad(count)}</span>
              </p>
              <button type="button" onClick={next} className="tm-arrow press" aria-label={t('a11y.review_next')}>
                <FaChevronRight aria-hidden="true" className={isArabic ? 'rotate-180' : ''} />
              </button>
            </div>
          </div>

          {/* The reviewers: jump to any review. Phones: one row of avatar
              chips that scrolls sideways; from md they all fit in a row. */}
          <div
            ref={railRef}
            role="group"
            aria-label={t('mHome.reviewers')}
            className="tm-picker m-rail">
            {testimonials.map((testimonial, index) => {
              const current = index === activeIndex;
              return (
                <button
                  key={testimonial.id}
                  type="button"
                  aria-current={current ? 'true' : undefined}
                  onClick={() => goTo(index)}
                  className="tm-pick press">
                  <span aria-hidden="true" className="tm-pick-avatar">
                    {testimonial.name.charAt(0)}
                  </span>
                  <span dir="auto" className="tm-pick-name">
                    <bdi dir="auto" lang={scriptLang(testimonial.name)}>{testimonial.name}</bdi>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Testimonials;
