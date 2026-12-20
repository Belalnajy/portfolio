'use client';
import { FaCalendarAlt, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { openBookCall } from '../lib/book-call-open';
import Reveal from './Reveal';
import { revealDelay } from '../lib/motion';

/**
 * A way into the "Book a call" sheet (BookCall.jsx), dressed for where it
 * stands:
 *
 *   plate  one of the contact section's plates (from md)
 *   row    a full-width row under the contact tiles (phones)
 *   quiet  the third, quiet action of a call-to-action band
 *
 * `placement` names the spot for analytics (call_open, call_request).
 */
const BookCallButton = ({ variant = 'quiet', placement, className = '' }) => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const Arrow = isArabic ? FaArrowLeft : FaArrowRight;
  const open = (event) => openBookCall(placement, event.currentTarget);

  if (variant === 'quiet') {
    return (
      <button type="button" onClick={open} aria-haspopup="dialog" className={`call-quiet press ${className}`}>
        <FaCalendarAlt aria-hidden="true" className="shrink-0 text-[0.9em]" />
        {t('v4_call.entry.quiet')}
      </button>
    );
  }

  // Among the plates it comes on screen as they do, second in their order.
  const Shell = variant === 'plate' ? Reveal : 'div';
  const shellProps = variant === 'plate' ? { x: isArabic ? 20 : -20, delay: revealDelay(1) } : {};

  // The same anatomy as the plates beside it (Contact.jsx): icon, name and
  // a line under it, an arrow. The button holds both lines (they are its
  // name) and stretches over the whole plate.
  return (
    <Shell className={`ct-card ct-card-link focus-card call-entry call-entry-${variant} ${className}`} {...shellProps}>
      <span aria-hidden="true" className="ct-card-icon">
        <FaCalendarAlt />
      </span>
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="min-w-0 flex-1 text-start block after:absolute after:inset-0 after:content-[''] after:rounded-[inherit]">
        <span className="ct-card-title block">{t('v4_call.entry.title')}</span>
        <span className="ct-card-value block">{t('v4_call.entry.hint')}</span>
      </button>
      <span aria-hidden="true" className="ct-card-arrow call-entry-arrow">
        <Arrow />
      </span>
    </Shell>
  );
};

export default BookCallButton;
