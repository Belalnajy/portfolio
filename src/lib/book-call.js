/**
 * "Book a call": the logic behind the booking sheet (components/BookCall.jsx).
 *
 * There is no calendar behind it. The visitor says what the call is about,
 * picks a day and a part of the day and gives a name; this module writes the
 * message and WhatsApp carries it. Belal confirms the exact time by reply.
 *
 * Everything here is plain functions over plain values: no React, no DOM, no
 * i18n instance. The sheet passes in the words of the page's language, so the
 * same code runs in the browser and in tests/unit/book-call.test.mjs.
 */

// What a call can be about, drawn from what he offers (the services page and
// the rescue page). The words are in the locale files under v4_call.topic.
export const CALL_TOPICS = ['platform', 'mobile', 'rescue', 'other'];

// Parts of the day he can be asked for, as hours on the clock in Cairo.
// A request, not a slot: he confirms the exact time by reply.
export const CALL_ZONE = 'Africa/Cairo';
export const CALL_WINDOWS = [
  { id: 'morning', from: 10, to: 13 },
  { id: 'afternoon', from: 14, to: 17 },
  { id: 'evening', from: 19, to: 22 },
];

// How many days are offered, starting tomorrow (in Cairo), Fridays left out.
export const CALL_DAY_COUNT = 10;
const FRIDAY = 5;

// What the visitor may type, at most.
export const CALL_LIMITS = { name: 60, note: 140 };

// Digits stay Latin in Arabic, as everywhere on the site. English dates are
// day first ("Monday 21 December"); English times are "7 PM".
const intlLocale = (language) => (language === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB');
const clockLocale = (language) => (language === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US');

// Newer ICU data puts narrow no-break spaces inside times ("7 PM"). A plain
// space reads the same and survives every chat app.
const plainSpaces = (text) => text.replace(/[\u00a0\u202f]/g, ' ');

const pad = (value) => String(value).padStart(2, '0');

/** The clock and calendar of `instant` in a time zone, as numbers. */
export const zoneParts = (instant, timeZone) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(instant);
  const read = (type) => Number(parts.find((part) => part.type === type).value);
  return { year: read('year'), month: read('month'), day: read('day'), hour: read('hour'), minute: read('minute') };
};

const parseDay = (id) => {
  const [year, month, day] = id.split('-').map(Number);
  return { year, month, day };
};

// A calendar day as a moment (noon UTC of that date), for weekday arithmetic
// and for formatting with `timeZone: 'UTC'`: the date it shows never slides.
const dayAnchor = (id) => {
  const { year, month, day } = parseDay(id);
  return new Date(Date.UTC(year, month - 1, day, 12));
};

/**
 * The days on offer, as 'YYYY-MM-DD' in Cairo's calendar: the next
 * `count` days after today that are not a Friday.
 */
export const callDays = (now = new Date(), count = CALL_DAY_COUNT) => {
  const today = zoneParts(now, CALL_ZONE);
  const days = [];
  for (let offset = 1; days.length < count; offset += 1) {
    const date = new Date(Date.UTC(today.year, today.month - 1, today.day + offset, 12));
    if (date.getUTCDay() === FRIDAY) continue;
    days.push(`${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`);
  }
  return days;
};

/** A day's names in the page's language: for its chip and for the message. */
export const dayLabel = (id, language) => {
  const date = dayAnchor(id);
  const format = (options) => plainSpaces(new Intl.DateTimeFormat(intlLocale(language), { timeZone: 'UTC', ...options }).format(date));
  return {
    weekday: format({ weekday: 'short' }),
    date: format({ day: 'numeric', month: 'short' }),
    full: format({ weekday: 'long', day: 'numeric', month: 'long' }),
  };
};

/** The moment the clock in `timeZone` reads `hour`:00 on the day `id`. */
export const zonedInstant = (id, hour, timeZone = CALL_ZONE) => {
  const { year, month, day } = parseDay(id);
  const wanted = Date.UTC(year, month - 1, day, hour);
  // What the zone's clock shows at that UTC moment tells its offset; twice,
  // so a day on which the clocks change still lands on the right hour.
  let instant = wanted;
  for (let pass = 0; pass < 2; pass += 1) {
    const shown = zoneParts(new Date(instant), timeZone);
    instant -= Date.UTC(shown.year, shown.month - 1, shown.day, shown.hour, shown.minute) - wanted;
  }
  return new Date(instant);
};

const clock = (instant, timeZone, language) => {
  const { minute } = zoneParts(instant, timeZone);
  return plainSpaces(
    new Intl.DateTimeFormat(clockLocale(language), {
      timeZone,
      hour: 'numeric',
      hour12: true,
      // On the hour almost everywhere; a zone half an hour off shows it.
      ...(minute ? { minute: '2-digit' } : {}),
    }).format(instant),
  );
};

/** The visitor's own time zone, or null where the browser will not say. */
export const visitorZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
};

/**
 * A part of the day on a given day, written out: in Cairo time always, and
 * in the visitor's own time when their clock differs from Cairo's then.
 *
 *   { cairo: '7 PM – 10 PM', local: { text: '8 PM – 11 PM', zone, shift } | null }
 *
 * `shift` is -1 or 1 when that part of the day starts on the day before or
 * after for the visitor, otherwise 0.
 */
export const windowTimes = (dayId, windowId, language, zone = null) => {
  const window = CALL_WINDOWS.find((item) => item.id === windowId);
  if (!window || !dayId) return null;
  const from = zonedInstant(dayId, window.from);
  const to = zonedInstant(dayId, window.to);
  const range = (timeZone) => `${clock(from, timeZone, language)} – ${clock(to, timeZone, language)}`;
  const cairo = range(CALL_ZONE);

  let local = null;
  if (zone && zone !== CALL_ZONE) {
    try {
      const there = zoneParts(from, zone);
      const here = zoneParts(from, CALL_ZONE);
      const sameClock = there.hour === here.hour && there.minute === here.minute && there.day === here.day;
      if (!sameClock) {
        const { year, month, day } = parseDay(dayId);
        const shift = Math.round((Date.UTC(there.year, there.month - 1, there.day) - Date.UTC(year, month - 1, day)) / 86400000);
        local = { text: range(zone), zone, shift: Math.sign(shift) };
      }
    } catch {
      // A zone name this browser does not know: Cairo time alone is still true.
    }
  }
  return { cairo, local };
};

/**
 * One line of what the visitor typed, safe to set inside the message: the
 * characters WhatsApp reads as formatting are dropped (a stray * would turn
 * half the message bold), white space is collapsed and the line is cut to
 * `max`, with an ellipsis when something was cut.
 */
export const cleanLine = (value, max) => {
  const text = String(value ?? '')
    .replace(/[*_~`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  // Counted in whole characters, so an emoji is never cut in half.
  const letters = [...text];
  if (letters.length <= max) return text;
  return `${letters.slice(0, max - 1).join('').trimEnd()}…`;
};

/**
 * The message, in the page's language. `strings` is v4_call.message from the
 * locale; the rest are the answers, already as words (the sheet resolves the
 * chosen ids to their labels):
 *
 *   topic      'A mobile app'
 *   note       the optional line, as typed
 *   day        'Saturday 21 December'
 *   window     'Evening'
 *   time       '7 PM – 10 PM'            (Cairo time)
 *   localTime  '8 PM – 11 PM', localZone 'Asia/Riyadh', localShift 0   (optional)
 *   name       as typed
 *
 * WhatsApp sets *text* in bold, which is what the labels use.
 */
export const buildCallMessage = ({ strings, topic, note, day, window, time, localTime, localZone, localShift = 0, name }) => {
  const row = (label, value) => `*${label}:* ${value}`;
  const cleanNote = cleanLine(note, CALL_LIMITS.note);
  const lines = [strings.greeting, '', row(strings.about, topic)];
  if (cleanNote) lines.push(row(strings.note, cleanNote));
  lines.push(row(strings.day, day));
  lines.push(row(strings.time, `${window}${strings.comma} ${time} ${strings.cairo}`));
  if (localTime) {
    const shifted = localShift < 0 ? ` ${strings.day_before}` : localShift > 0 ? ` ${strings.day_after}` : '';
    lines.push(row(strings.my_time, `${localTime}${shifted}${localZone ? ` (${localZone})` : ''}`));
  }
  lines.push(row(strings.name, cleanLine(name, CALL_LIMITS.name)));
  return lines.join('\n');
};

/** What is still missing before the request can be sent, in form order. */
export const missingAnswers = ({ topic, day, window, name }, days) =>
  [
    !CALL_TOPICS.includes(topic) && 'topic',
    !days.includes(day) && 'day',
    !CALL_WINDOWS.some((item) => item.id === window) && 'window',
    !cleanLine(name, CALL_LIMITS.name) && 'name',
  ].filter(Boolean);

/* ------------------------------------------------------------------ draft
 * An unfinished choice is remembered for the visit, in sessionStorage and
 * nowhere else, so closing the sheet by accident does not lose it. Storage
 * can be missing or refuse (private windows, blocked storage): every access
 * is wrapped and the sheet simply starts empty.
 */
const DRAFT_KEY = 'call:draft';
const EMPTY = { topic: '', note: '', day: '', window: '', name: '' };

export const readDraft = (storage, days) => {
  try {
    const saved = JSON.parse(storage.getItem(DRAFT_KEY) ?? 'null');
    if (!saved || typeof saved !== 'object') return { ...EMPTY };
    const text = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');
    return {
      topic: CALL_TOPICS.includes(saved.topic) ? saved.topic : '',
      note: text(saved.note, CALL_LIMITS.note),
      // A day that has passed since it was chosen is no longer on offer.
      day: days.includes(saved.day) ? saved.day : '',
      window: CALL_WINDOWS.some((item) => item.id === saved.window) ? saved.window : '',
      name: text(saved.name, CALL_LIMITS.name),
    };
  } catch {
    return { ...EMPTY };
  }
};

export const writeDraft = (storage, draft) => {
  try {
    storage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    /* nothing to remember it in */
  }
};

export const clearDraft = (storage) => {
  try {
    storage.removeItem(DRAFT_KEY);
  } catch {
    /* nothing to clear */
  }
};

/* ------------------------------------------------------------------- open
 * Any button, anywhere, asks for the sheet with an event (the FAQ panel and
 * the command palette open the same way), so entry points need no shared
 * state. `placement` names the button for analytics.
 */
export const CALL_OPEN_EVENT = 'call:open';

export const openBookCall = (placement, opener) => {
  window.dispatchEvent(new CustomEvent(CALL_OPEN_EVENT, { detail: { placement, opener } }));
};
