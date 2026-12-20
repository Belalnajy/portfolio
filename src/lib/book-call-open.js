/**
 * How a button asks for the "Book a call" sheet, and where the way out of it
 * leads. Kept apart from lib/book-call.js (the days, the windows, the
 * message) so that the shell and the buttons, which are in every page's
 * first download, carry these few lines and nothing else of the feature.
 */

// Any button, anywhere, asks for the sheet with an event (the FAQ panel and
// the command palette open the same way), so entry points need no shared
// state. `placement` names the button for analytics; `opener` is the button
// itself, to hand focus back to.
export const CALL_OPEN_EVENT = 'call:open';

export const openBookCall = (placement, opener) => {
  window.dispatchEvent(new CustomEvent(CALL_OPEN_EVENT, { detail: { placement, opener } }));
};

/**
 * The contact form, for a visitor without WhatsApp: the one on this page
 * when it has one, otherwise the home page's, in the page's language.
 */
export const contactFormHref = (isArabic) => {
  if (typeof document !== 'undefined' && document.getElementById('contact')) return '#contact';
  return isArabic ? '/ar#contact' : '/#contact';
};
