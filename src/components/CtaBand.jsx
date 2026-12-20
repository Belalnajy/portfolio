'use client';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaWhatsapp, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { track } from '@vercel/analytics';
import Reveal from './Reveal';
import { whatsappUrl } from './WhatsAppButton';
import { brandColor } from '../lib/brand-colors';
import { useTilt } from '../lib/use-tilt';
import BookCallButton from './BookCallButton';

/**
 * A call-to-action band between home sections: one line of copy, then
 * WhatsApp and a quote request. `copy` picks the wording from cta_band.<copy>
 * so each band can speak to the section above it.
 *
 * It is an object, not a strip of the page: a copper-edged slab that turns a
 * little towards the pointer (useTilt), with the copy and the buttons sliding
 * over its face and a few of the brand's copper modules standing off its corner.
 * A band of light crosses it once as it comes on screen (`.cta-slab` in
 * globals.css). At rest, without script and under reduced motion it is a
 * flat, finished card.
 *
 * The WhatsApp href is attached after hydration, like the floating button,
 * so the number is never in the prerendered HTML.
 */
const CtaBand = ({ copy }) => {
  const { t, i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const stage = useTilt({ ease: 0.09 });
  const Arrow = i18n.language === 'ar' ? FaArrowLeft : FaArrowRight;

  return (
    // A plain div: a band is a nudge between sections, not a landmark.
    // Phones: the two actions stacked at full width in the thumb zone. The
    // neighbouring sections bring their own space, so the band only adds a
    // little air above itself.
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
              <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-[rgb(var(--foreground))] leading-snug rtl:leading-[1.6]">
                {t(`cta_band.${copy}.title`)}
              </p>
              <p className="text-sm md:text-base text-[rgb(var(--muted-foreground))] mt-1.5 max-md:mt-2 type-small max-w-xl">
                {t(`cta_band.${copy}.body`)}
              </p>
            </div>
            <div className="cta-actions tilt-slide-2">
              <a
                href={mounted ? whatsappUrl(t('whatsapp.message')) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp_click', { placement: `band_${copy}` })}
                style={{ '--wa': brandColor('WhatsApp') }}
                className="cta-primary press">
                <FaWhatsapp aria-hidden="true" className="text-xl shrink-0" />
                {t('contact.info.whatsapp_cta')}
              </a>
              <a
                href="#contact"
                onClick={() => track('quote_click', { placement: `band_${copy}` })}
                className="cta-secondary press">
                {t('packages.cta')}
                <Arrow aria-hidden="true" className="text-xs shrink-0" />
              </a>
              {/* The quiet third action: ask for a short call instead. */}
              <BookCallButton placement={`band_${copy}`} />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default CtaBand;
