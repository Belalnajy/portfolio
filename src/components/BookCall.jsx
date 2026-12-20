'use client';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { m, AnimatePresence, useDragControls, useReducedMotion } from 'framer-motion';
import { FaWhatsapp, FaTimes, FaRegClock, FaCheck } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { track } from '@vercel/analytics';
import { whatsappUrl } from './WhatsAppButton';
import { brandColor } from '../lib/brand-colors';
import { useFocusTrap } from '../lib/useFocusTrap';
import { useEscapeLayer } from '../lib/useEscapeLayer';
import { contactFormHref } from '../lib/book-call-open';
import {
  CALL_TOPICS,
  CALL_WINDOWS,
  CALL_LIMITS,
  buildCallMessage,
  callDays,
  clearDraft,
  dayLabel,
  missingAnswers,
  readDraft,
  visitorZone,
  windowTimes,
  writeDraft,
} from '../lib/book-call';

const PHONE_QUERY = '(max-width: 767px)';
const EMPTY = { topic: '', note: '', day: '', window: '', name: '' };

// sessionStorage itself can throw when storage is blocked; the helpers in
// lib/book-call.js take whatever this returns and cope with null.
const sessionStore = () => {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
};

/**
 * "Book a call": a fourth way in, beside the form, WhatsApp and a quote
 * request, for a client who would rather talk for a few minutes at a time
 * that suits them. There is no calendar service behind it. The visitor
 * answers four things (what it is about, the day and the part of the day
 * they would prefer, a name), the site writes the message in the page's
 * language, and their own WhatsApp sends it. It is a request and the day and
 * time are a preference: Belal replies to confirm it or suggest another.
 *
 * A modal dialog in the pattern of the project sheet: a bottom sheet on a
 * phone (drag its handle or header down to close), a centred dialog from md.
 * Everything behind it is inert, Tab stays inside, Escape (through the
 * shared layer stack) closes it and focus goes back to the button that
 * opened it. The four questions are real radio groups and a text field, so
 * the keyboard and a screen reader get them for free.
 *
 * Nothing leaves the browser: the answers live in component state, with an
 * unfinished choice kept in sessionStorage for the visit, and the only thing
 * sent anywhere is the WhatsApp message the visitor sends themselves.
 * Mounted on demand by BookCallHost, so none of this is in a page's first
 * download.
 */
const BookCall = ({ open, placement, onClose }) => {
  const { t, i18n } = useTranslation();
  const language = i18n.language === 'ar' ? 'ar' : 'en';
  const isArabic = language === 'ar';
  const reduceMotion = useReducedMotion();
  const dragControls = useDragControls();
  const dialogRef = useRef(null);
  const id = useId();

  // Never rendered on the server (BookCallHost loads it in the browser), so
  // the first render can already know which of the two it is: a sheet that
  // started as the dialog would be caught halfway through the wrong entrance.
  const [isPhone, setIsPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE_QUERY).matches);
  useEffect(() => {
    const query = window.matchMedia(PHONE_QUERY);
    const sync = () => setIsPhone(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  // The days are worked out when the sheet opens, so one left open past
  // midnight and reopened does not offer yesterday.
  const days = useMemo(() => (open ? callDays() : []), [open]);
  const zone = useMemo(() => visitorZone(), []);

  const [form, setForm] = useState(EMPTY);
  // Which answers a send attempt found missing; shown only after one.
  const [errors, setErrors] = useState([]);
  // After a send: the link and the message, for the "one step left" panel.
  const [sent, setSent] = useState(null);

  useEffect(() => {
    if (!open) return;
    setForm(readDraft(sessionStore(), days));
    setErrors([]);
    setSent(null);
  }, [open, days]);

  const update = (key, value) => {
    setForm((previous) => {
      const next = { ...previous, [key]: value };
      writeDraft(sessionStore(), next);
      return next;
    });
    setErrors((previous) => previous.filter((item) => item !== key));
  };

  // Everything behind the sheet is inert while it is open (see ProjectModal).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return undefined;
    const behind = [...document.body.children].filter(
      (el) => !el.contains(dialog) && !el.hasAttribute('data-modal-backdrop') && !el.inert,
    );
    behind.forEach((el) => {
      el.inert = true;
    });
    const root = document.documentElement;
    root.setAttribute('data-sheet-open', '');
    return () => {
      behind.forEach((el) => {
        el.inert = false;
      });
      root.removeAttribute('data-sheet-open');
    };
  }, [open]);

  useFocusTrap(dialogRef, open);

  // The dialog itself takes focus, so its title and the line under it are
  // what a screen reader announces, and no control wears a focus ring before
  // the visitor has touched anything. Shift+Tab from there wraps to the end.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return undefined;
    dialog.focus({ preventScroll: true, focusVisible: false });
    const onKeyDown = (event) => {
      if (event.key !== 'Tab' || !event.shiftKey || document.activeElement !== dialog) return;
      const controls = [...dialog.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')].filter(
        (el) => el.offsetParent !== null,
      );
      if (controls.length === 0) return;
      event.preventDefault();
      controls[controls.length - 1].focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEscapeLayer(open, onClose);

  const timesFor = (windowId) => windowTimes(form.day || days[0], windowId, language, zone);

  const submit = (event) => {
    event.preventDefault();
    const missing = missingAnswers(form, days);
    if (missing.length) {
      setErrors(missing);
      // To the first thing that needs an answer; the alert says what.
      const first = dialogRef.current?.querySelector(`[data-field="${missing[0]}"] input`);
      first?.focus();
      return;
    }
    const times = timesFor(form.window);
    const message = buildCallMessage({
      strings: t('v4_call.message', { returnObjects: true }),
      topic: t(`v4_call.topic.options.${form.topic}`),
      note: form.note,
      day: dayLabel(form.day, language).full,
      window: t(`v4_call.window.options.${form.window}`),
      time: times.cairo,
      localTime: times.local?.text,
      localZone: times.local?.zone,
      localNote: times.local?.note,
      name: form.name,
    });
    // Built on the click, like every WhatsApp link on the site: the number
    // is never in the HTML a scraper reads.
    const url = whatsappUrl(message);
    track('call_request', { placement, topic: form.topic, window: form.window });
    const tab = window.open(url, '_blank');
    if (tab) tab.opener = null;
    clearDraft(sessionStore());
    setSent({ url, message });
    dialogRef.current?.focus({ preventScroll: true });
  };

  if (typeof document === 'undefined') return null;

  const sheetMotion = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.2 } }
    : isPhone
      ? {
          initial: { y: '100%' },
          animate: { y: 0 },
          exit: { y: '100%' },
          transition: { type: 'spring', damping: 40, stiffness: 420 },
        }
      : {
          initial: { opacity: 0, scale: 0.97, y: 14 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.97, y: 14 },
          transition: { type: 'spring', damping: 28, stiffness: 320 },
        };
  const startDrag = (event) => {
    if (!isPhone || reduceMotion || event.target.closest('button, a, input')) return;
    dragControls.start(event);
  };

  const errorId = (key) => `${id}-${key}-error`;
  const has = (key) => errors.includes(key);
  // One question: its numbered heading, the answers, its error line once a
  // send attempt has come up short, and anything that belongs under that.
  const step = (number, key, label, children, after = null) => (
    <div className="call-step" data-field={key}>
      <h3 id={`${id}-${key}`} className="call-legend">
        <span aria-hidden="true" className="call-num">
          {number}
        </span>
        {label}
      </h3>
      {children}
      {has(key) && (
        <p id={errorId(key)} className="call-error">
          {t(`v4_call.${key}.error`)}
        </p>
      )}
      {after}
    </div>
  );
  const group = (key) => ({
    role: 'radiogroup',
    'aria-labelledby': `${id}-${key}`,
    'aria-required': true,
    'aria-invalid': has(key) || undefined,
    'aria-describedby': has(key) ? errorId(key) : undefined,
  });

  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          <m.div
            key="call-scrim"
            data-modal-backdrop=""
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="call-scrim"
          />
          <div key="call-wrap" className="call-wrap">
            <m.div
              {...sheetMotion}
              drag={isPhone && !reduceMotion ? 'y' : false}
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 140 || info.velocity.y > 600) onClose();
              }}
              ref={dialogRef}
              tabIndex={-1}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`${id}-title`}
              aria-describedby={`${id}-subtitle`}
              className="call-sheet text-start">
              <div aria-hidden="true" onPointerDown={startDrag} className="call-handle">
                <span />
              </div>
              <div onPointerDown={startDrag} className="call-head">
                <div className="min-w-0">
                  <h2 id={`${id}-title`} className="call-title font-display">
                    {t(sent ? 'v4_call.sent.title' : 'v4_call.title')}
                  </h2>
                  <p id={`${id}-subtitle`} className="call-subtitle">
                    {t(sent ? 'v4_call.sent.body' : 'v4_call.subtitle')}
                  </p>
                </div>
                <button type="button" onClick={onClose} aria-label={t('v4_call.close')} className="call-close press">
                  <FaTimes aria-hidden="true" size={15} />
                </button>
              </div>

              {sent ? (
                <div className="call-body call-sent">
                  {/* What was written, so nothing about the message is a
                      surprise once WhatsApp opens. */}
                  <p className="call-sent-label">
                    <span aria-hidden="true" className="call-sent-mark">
                      <FaCheck />
                    </span>
                    {t('v4_call.sent.preview')}
                  </p>
                  <p dir="auto" className="call-bubble">
                    {/* WhatsApp sets *text* in bold; so does this preview. */}
                    {sent.message.split('\n').map((line, index) => {
                      const labelled = /^\*(.+?)\*\s(.*)$/.exec(line);
                      return (
                        <span key={index}>
                          {index > 0 && '\n'}
                          {labelled ? (
                            <>
                              <b>{labelled[1]}</b> {labelled[2]}
                            </>
                          ) : (
                            line
                          )}
                        </span>
                      );
                    })}
                  </p>
                  <div className="call-sent-actions">
                    <a
                      href={sent.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ '--wa': brandColor('WhatsApp') }}
                      className="cta-primary press">
                      <FaWhatsapp aria-hidden="true" className="text-xl shrink-0" />
                      {t('v4_call.sent.again')}
                    </a>
                    <button type="button" onClick={onClose} className="cta-secondary press">
                      {t('v4_call.sent.done')}
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={submit} className="call-form">
                  <div className="call-body">
                    {step(
                      1,
                      'topic',
                      t('v4_call.topic.legend'),
                      <div {...group('topic')} className="call-options">
                        {CALL_TOPICS.map((key) => (
                          <label key={key} className="call-chip">
                            <input
                              type="radio"
                              name={`${id}-topic`}
                              value={key}
                              checked={form.topic === key}
                              onChange={() => update('topic', key)}
                            />
                            <span>{t(`v4_call.topic.options.${key}`)}</span>
                          </label>
                        ))}
                      </div>,
                      <>
                        <label htmlFor={`${id}-note`} className="call-note-label">
                          {t('v4_call.note.label')}
                          <span>{t('v4_call.note.optional')}</span>
                        </label>
                        <input
                          id={`${id}-note`}
                          type="text"
                          value={form.note}
                          onChange={(event) => update('note', event.target.value)}
                          maxLength={CALL_LIMITS.note}
                          autoComplete="off"
                          enterKeyHint="next"
                          placeholder={t('v4_call.note.placeholder')}
                          className="ct-input text-start"
                        />
                      </>,
                    )}

                    {step(
                      2,
                      'day',
                      t('v4_call.day.legend'),
                      <div {...group('day')} className="call-days">
                        {days.map((day) => {
                          const label = dayLabel(day, language);
                          return (
                            <label key={day} className="call-chip call-day">
                              <input
                                type="radio"
                                name={`${id}-day`}
                                value={day}
                                checked={form.day === day}
                                onChange={() => update('day', day)}
                                aria-label={label.full}
                              />
                              <span aria-hidden="true">
                                <b>{label.weekday}</b>
                                {label.date}
                              </span>
                            </label>
                          );
                        })}
                      </div>,
                    )}

                    {step(
                      3,
                      'window',
                      t('v4_call.window.legend'),
                      <div {...group('window')} className="call-windows">
                        {CALL_WINDOWS.map((item) => {
                          const times = timesFor(item.id);
                          return (
                            <label key={item.id} className="call-chip call-window">
                              <input
                                type="radio"
                                name={`${id}-window`}
                                value={item.id}
                                checked={form.window === item.id}
                                onChange={() => update('window', item.id)}
                              />
                              <span>
                                <b>{t(`v4_call.window.options.${item.id}`)}</b>
                                <span className="call-time">
                                  {times.cairo} {t('v4_call.window.cairo')}
                                </span>
                                {times.local && (
                                  <span className="call-time call-time-local">
                                    {times.local.text} {t('v4_call.window.yours')}
                                    {times.local.note && ` (${t(`v4_call.window.${times.local.note}`)})`}
                                  </span>
                                )}
                              </span>
                            </label>
                          );
                        })}
                      </div>,
                    )}

                    {step(
                      4,
                      'name',
                      <label htmlFor={`${id}-name-input`}>{t('v4_call.name.legend')}</label>,
                      <input
                        id={`${id}-name-input`}
                        type="text"
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        maxLength={CALL_LIMITS.name}
                        autoComplete="name"
                        enterKeyHint="send"
                        required
                        aria-invalid={has('name') || undefined}
                        aria-describedby={has('name') ? errorId('name') : undefined}
                        placeholder={t('v4_call.name.placeholder')}
                        className="ct-input text-start"
                      />,
                    )}
                  </div>

                  <div className="call-foot">
                    {/* Said once, aloud, when a send attempt comes up short;
                        each question also carries its own line above. */}
                    <p role="alert" className={errors.length ? 'call-alert' : 'sr-only'}>
                      {errors.length > 0 &&
                        `${t('v4_call.missing')} ${errors.map((key) => t(`v4_call.${key}.short`)).join(`${t('v4_call.message.comma')} `)}.`}
                    </p>
                    <p className="call-promise">
                      <FaRegClock aria-hidden="true" className="shrink-0 mt-[0.2em]" />
                      <span>{t('v4_call.promise')}</span>
                    </p>
                    <button type="submit" style={{ '--wa': brandColor('WhatsApp') }} className="cta-primary call-submit press">
                      <FaWhatsapp aria-hidden="true" className="text-xl shrink-0" />
                      {t('v4_call.submit')}
                    </button>
                    <p className="call-alt">
                      {t('v4_call.no_whatsapp')}{' '}
                      {/* This page's own form when it has one, else the home page's. */}
                      <a href={contactFormHref(isArabic)} onClick={onClose}>
                        {t('v4_call.use_form')}
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </m.div>
          </div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default BookCall;
