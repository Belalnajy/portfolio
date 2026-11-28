'use client';
import { useSyncExternalStore } from 'react';

/**
 * Blueprint mode: the page with its construction lines showing (see
 * components/Blueprint.jsx and "Blueprint mode" in globals.css).
 *
 * Like the theme (useTheme.js), the <html data-blueprint> attribute is the
 * single source of truth and every caller subscribes to one store, so the
 * footer switch and the on-screen readout cannot disagree. The choice is
 * remembered in localStorage and restored by <Blueprint /> after hydration:
 * it is a way of looking at the page, not a theme, so it does not need to be
 * in place before first paint.
 */
export const BLUEPRINT_KEY = 'blueprint';

const listeners = new Set();
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const isOnNow = () => document.documentElement.hasAttribute('data-blueprint');
const isOnServer = () => false;

export const setBlueprint = (on) => {
  document.documentElement.toggleAttribute('data-blueprint', on);
  try {
    if (on) localStorage.setItem(BLUEPRINT_KEY, '1');
    else localStorage.removeItem(BLUEPRINT_KEY);
  } catch {
    // Storage blocked: the mode still applies for this page view.
  }
  listeners.forEach((listener) => listener());
};

export const useBlueprint = () => {
  const on = useSyncExternalStore(subscribe, isOnNow, isOnServer);
  return { on, toggle: () => setBlueprint(!isOnNow()) };
};
