'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { track } from '@vercel/analytics';
import { CALL_OPEN_EVENT } from '../lib/book-call';

// The sheet and its logic are a chunk of their own, fetched the first time
// someone asks for a call: no page pays for it up front.
const BookCall = dynamic(() => import('./BookCall'), { ssr: false });

/**
 * Where the "Book a call" sheet lives: once, in the shell, opened from any
 * button with an event (openBookCall in lib/book-call.js), the way the FAQ
 * panel and the command palette are. Renders nothing until the first ask.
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
