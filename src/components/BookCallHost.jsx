'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTranslation } from 'react-i18next';
import { track } from '@vercel/analytics';
import { CALL_OPEN_EVENT, contactFormHref } from '../lib/book-call-open';

/**
 * What stands in for the sheet when its chunk cannot be fetched (offline, a
 * blocked request, a deploy that replaced the file): the visitor asked for a
 * way to reach him, so they are taken to the contact form instead. Without
 * this the failed import is an uncaught error and the whole page is replaced
 * by the error screen.
 */
const BookCallFallback = ({ open, onClose }) => {
  const { i18n } = useTranslation();
  useEffect(() => {
    if (!open) return;
    onClose();
    const href = contactFormHref(i18n.language === 'ar');
    if (href.startsWith('#')) {
      // Scrolled to directly as well: setting a hash the URL already has
      // does not move the page.
      window.location.hash = href;
      document.getElementById(href.slice(1))?.scrollIntoView();
    } else {
      window.location.assign(href);
    }
  }, [open, onClose, i18n.language]);
  return null;
};

// The sheet and its logic are a chunk of their own, fetched the first time
// someone asks for a call: no page pays for it up front.
const BookCall = dynamic(() => import('./BookCall').catch(() => ({ default: BookCallFallback })), { ssr: false });

/**
 * Where the "Book a call" sheet lives: once, in the shell, opened from any
 * button with an event (openBookCall in lib/book-call-open.js), the way the
 * FAQ panel and the command palette are. Renders nothing until the first ask.
 */
const BookCallHost = () => {
  const [state, setState] = useState({ asked: false, open: false, placement: 'unknown' });
  // The button that asked. Safari does not focus a button on click, so the
  // sheet's focus trap alone would hand focus back to nothing there.
  const opener = useRef(null);

  useEffect(() => {
    const onOpen = (event) => {
      const placement = event.detail?.placement ?? 'unknown';
      opener.current = event.detail?.opener ?? null;
      track('call_open', { placement });
      setState({ asked: true, open: true, placement });
    };
    window.addEventListener(CALL_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CALL_OPEN_EVENT, onOpen);
  }, []);

  const close = useCallback(() => {
    setState((previous) => ({ ...previous, open: false }));
    const button = opener.current;
    // After the sheet's own clean-up (the page behind it is live again).
    requestAnimationFrame(() => {
      if (button?.isConnected && document.activeElement === document.body) button.focus({ preventScroll: true });
    });
  }, []);

  if (!state.asked) return null;
  return <BookCall open={state.open} placement={state.placement} onClose={close} />;
};

export default BookCallHost;
