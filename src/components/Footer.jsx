"use client";
import Reveal from './Reveal';
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
  FaArrowRight,
  FaArrowLeft,
} from 'react-icons/fa';
import PlatformLinks from './PlatformLinks';
import { useTranslation } from 'react-i18next';
import { useMemo } from 'react';
import { homeAnchor } from '../lib/home-anchor';
import { TEACHING_PUBLIC } from '../lib/teaching';

// Column headings: the small tracked copper label used for eyebrows.
const FOOTER_HEADING = 'ft-heading';

const Footer = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  // Anchors live on the home page; routes are their own pages. `home` keeps
  // every link inside the language being read.
  const home = isArabic ? '/ar' : '';
  const quickLinks = useMemo(
    () => [
      { name: t('nav.home'), href: `${home}/` },
      { name: t('nav.about'), href: homeAnchor(isArabic, 'about') },
      // The timeline and the platform suite moved off the home page to /cv.
      { name: t('nav.timeline'), href: `${home}/cv#experience` },
      { name: t('nav.suite'), href: `${home}/cv#platform-suite` },
      { name: t('nav.projects'), href: `${home}/work` },
      { name: t('nav.services'), href: `${home}/services` },
      { name: t('v4_solutions.nav'), href: `${home}/solutions` },
      { name: t('nav.now'), href: `${home}/now` },
      { name: t('nav.blog'), href: `${home}/blog` },
      ...(TEACHING_PUBLIC ? [{ name: t('nav.teaching'), href: `${home}/teaching` }] : []),
      { name: t('nav.rescue'), href: `${home}/rescue` },
      { name: t('nav.testimonials'), href: `${home}/testimonials` },
      { name: t('nav.cv'), href: `${home}/cv` },
      { name: t('nav.uses'), href: `${home}/uses` },
      { name: t('nav.privacy'), href: `${home}/privacy` },
      { name: t('nav.contact'), href: homeAnchor(isArabic, 'contact') },
    ],
    [t, home, isArabic],
  );

  const contactInfo = useMemo(
    () => [
      {
        icon: <FaEnvelope />,
        text: 'belalnajy9@gmail.com',
        href: 'mailto:belalnajy9@gmail.com',
      },
      {
        icon: <FaMapMarkerAlt />,
        text: t('contact.info.alexandria'),
        href: null,
      },
    ],
    [t],
  );

  const socialLinks = [
    {
      icon: <FaGithub />,
      href: 'https://github.com/Belalnajy',
      label: 'GitHub',
    },
    {
      icon: <FaLinkedin />,
      href: 'https://linkedin.com/in/belalnajy',
      label: 'LinkedIn',
    },
    {
      icon: <FaEnvelope />,
      href: 'mailto:belalnajy9@gmail.com',
      label: t('contact.info.email'),
    },
  ];

  // Back to the top for the eye, and for the keyboard: focus moves to the
  // page content, so the next Tab is not still at the bottom of the footer.
  const scrollToTop = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };

  const Arrow = isArabic ? FaArrowLeft : FaArrowRight;

  // The page's ending: the brand statement and the link columns, then the
  // name laid out on the floor in perspective, running away towards the
  // horizon, and under it the way back to the top (`.ft-*` in globals.css).
  return (
    <footer
      className="ft-root relative text-[rgb(var(--foreground))] pt-14 md:pt-20 pb-[calc(var(--tabbar-total)+1.5rem)] md:pb-0 overflow-hidden text-start">
      <div className="shell relative z-10">
        <div className="ft-grid">
          {/* Brand */}
          <Reveal y={20} duration={0.5} className="ft-brand">
            {/* Brand row: on phones it ends with the back-to-top button. */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="font-display text-2xl md:text-3xl font-bold bg-gradient-to-r from-[rgb(var(--accent))] to-[rgb(var(--accent-hover))] bg-clip-text text-transparent">
                {t('footer.about_title')}
              </h3>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label={t('footer.back_to_top')}
                className="press md:hidden shrink-0 w-11 h-11 rounded-full flex items-center justify-center bg-[rgb(var(--text))]/[0.06] border border-[rgb(var(--border-subtle))] text-[rgb(var(--foreground))]">
                <FaArrowUp aria-hidden="true" size={14} />
              </button>
            </div>
            <p className="text-[rgb(var(--muted-foreground))] mb-6 leading-relaxed text-base max-w-sm">
              {t('footer.about_text')}
            </p>
            {/* Social Links */}
            <div className="flex gap-3 flex-wrap">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="ft-social press"
                  aria-label={social.label}>
                  {social.icon}
                </a>
              ))}
            </div>
          </Reveal>

          {/* Quick Links */}
          <Reveal y={20} duration={0.5} delay={0.1} className="ft-links">
            <h3 className={FOOTER_HEADING}>{t('footer.quick_links')}</h3>
            <ul className="ft-link-list">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="ft-link press-tint">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact Info */}
          <Reveal y={20} duration={0.5} delay={0.2} className="ft-contact">
            <h3 className={FOOTER_HEADING}>{t('footer.get_in_touch')}</h3>
            <ul className="space-y-1">
              {contactInfo.map((info) => (
                <li key={info.text} className="flex items-center gap-3">
                  <span aria-hidden="true" className="ft-contact-icon">
                    {info.icon}
                  </span>
                  {info.href ? (
                    <a
                      href={info.href}
                      dir="ltr"
                      className="inline-flex items-center min-h-[44px] text-[rgb(var(--foreground))] hover:text-[rgb(var(--primary))] transition-colors text-[15px] font-medium break-all">
                      {info.text}
                    </a>
                  ) : (
                    <span className="inline-flex items-center min-h-[44px] text-[rgb(var(--muted-foreground))] text-[15px] font-medium">
                      {info.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            {/* Where to follow, in the same block as the ways to write. */}
            <div className="mt-5">
              <p className={FOOTER_HEADING}>{t('footer.follow_me')}</p>
              <PlatformLinks variant="footer" align="start" />
            </div>

            {/* Phones already have the tab bar's contact button. */}
            <div className="mt-6 hidden md:block">
              {/* The contact section lives on the home page; a bare #contact was
                  a dead link everywhere else the footer renders. */}
              <a href={homeAnchor(isArabic, 'contact')} data-metal="" className="ft-cta">
                <span className="relative z-[1] inline-flex items-center gap-2.5">
                  {t('contact.title')}
                  <Arrow aria-hidden="true" className="text-xs" />
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* The name on the floor. Decorative: the same words are the heading
          above. Left-to-right in both languages is not forced: Arabic sets
          it in Arabic, right to left. */}
      <div className="ft-floor" aria-hidden="true">
        <div className="ft-floor-grid" />
        <p className="ft-wordmark font-display">{t('footer.about_title')}</p>
      </div>

      {/* The last line: back to the top (from md; phones have it in the
          brand row). In the middle: both bottom corners of the screen hold
          floating controls at one width or another. */}
      <div className="ft-end shell hidden md:flex">
        <button type="button" onClick={scrollToTop} className="ft-top group">
          <span>{t('footer.back_to_top')}</span>
          <span aria-hidden="true" className="ft-top-arrow">
            <FaArrowUp size={12} />
          </span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
