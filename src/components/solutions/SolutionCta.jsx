'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaWhatsapp, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { track } from '@vercel/analytics';
import Reveal from '../Reveal';
import { whatsappUrl } from '../WhatsAppButton';
import { brandColor } from '../../lib/brand-colors';
import { useTilt } from '../../lib/use-tilt';
import BookCallButton from '../BookCallButton';

/**
 * The closing call to action of a solution page: the home page's copper-edged
 * slab (CtaBand.jsx; `.cta-band`, `.cta-slab` and the rest in globals.css),
 * reused as it is, the way the case studies reuse it. It is its own component
 * only because a band takes its wording from `cta_band.<copy>` and its
 * analytics placement from that key, and here both belong to the page: the
 * title and body are the page's own, the WhatsApp message names what the
 * visitor came for, and the placement says which page the click came from.
 *
 * The same three actions as every band: WhatsApp, the form further down the
 * page (#contact), and the quiet third one, a short call (the "Book a call"
 * sheet). The WhatsApp href is attached after hydration, like the band's and
 * the floating button's, so the number is never in the prerendered HTML.
 *
 * `placement` is the page's own (`solution_<key>`): the two buttons report
 * `<placement>_band`, the call sheet `<placement>`.
 */
const SolutionCta = ({ title, body, message, placement }) => {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stage = useTilt({ ease: 0.09 });
  const Arrow = i18n.language === 'ar' ? FaArrowLeft : FaArrowRight;

  return (
    <div className="shell cta-band">
      <Reveal near y={24} duration={0.6}>
        <div ref={stage} className="cta-stage stage-3d">
          <div className="cta-slab tilt-surface text-start">
            <span aria-hidden="true" className="cta-sweep" />
            <span aria-hidden="true" className="cta-blocks">
              <i />
              <i />
              <i />
            </span>
            <div className="cta-copy tilt-slide-1">
              <h2 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[rgb(var(--foreground))] leading-snug rtl:leading-[1.6]">
                {title}
              </h2>
              <p className="text-sm md:text-base text-[rgb(var(--muted-foreground))] mt-1.5 max-md:mt-2 type-small max-w-xl">
                {body}
              </p>
            </div>
            <div className="cta-actions tilt-slide-2">
              <a
                href={mounted ? whatsappUrl(message) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { placement: `${placement}_band` })}
                style={{ '--wa': brandColor('WhatsApp') }}
                className="cta-primary press">
                <FaWhatsapp aria-hidden="true" className="text-xl shrink-0" />
                {t('contact.info.whatsapp_cta')}
              </a>
              <a
                href="#contact"
                onClick={() => track('quote_click', { placement: `${placement}_band` })}
                className="cta-secondary press">
                {t('packages.cta')}
                <Arrow aria-hidden="true" className="text-xs shrink-0" />
              </a>
              {/* The quiet third action: ask for a short call instead. */}
              <BookCallButton placement={placement} />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default SolutionCta;
