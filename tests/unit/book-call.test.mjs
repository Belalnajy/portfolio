// "Book a call" (src/lib/book-call.js): the days on offer, the time windows
// in Cairo and in the visitor's own time, and the WhatsApp message in both
// languages. The sheet itself is covered in tests/browser/book-call.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import en from '../../src/locales/en.js';
import ar from '../../src/locales/ar.js';
import {
  CALL_LIMITS,
  CALL_TOPICS,
  CALL_WINDOWS,
  buildCallMessage,
  callDays,
  cleanLine,
  clearDraft,
  dayLabel,
  missingAnswers,
  readDraft,
  windowTimes,
  writeDraft,
  zonedInstant,
} from '../../src/lib/book-call.js';

const strings = { en: en.translation.v4_call, ar: ar.translation.v4_call };
// The link every WhatsApp button on the site builds (whatsappUrl in
// components/WhatsAppButton.jsx): the text percent-encoded after ?text=.
const link = (message) => `https://wa.me/200000000000?text=${encodeURIComponent(message)}`;

// Sunday 20 December 2026, 11:00 in Cairo.
const NOW = new Date('2026-12-20T09:00:00Z');

test('the days on offer start the day after tomorrow in Cairo, skip Fridays and number ten', () => {
  const days = callDays(NOW);
  assert.equal(days.length, 10);
  // Never today or tomorrow: the reply that agrees a time can take 24 hours.
  assert.ok(!days.includes('2026-12-20') && !days.includes('2026-12-21'), 'today or tomorrow is offered');
  assert.equal(days[0], '2026-12-22');
  assert.ok(!days.includes('2026-12-25'), 'Friday 25 December is offered');
  assert.deepEqual(days.slice(2, 4), ['2026-12-24', '2026-12-26']);
  for (const day of days) assert.notEqual(new Date(`${day}T12:00:00Z`).getUTCDay(), 5, `${day} is a Friday`);
  assert.deepEqual([...days].sort(), days, 'the days are not in order');
});

test('"the day after tomorrow" is counted on Cairo\'s calendar, not on UTC\'s', () => {
  // 23:30 on Tuesday 22 December in Cairo is still the 22nd in UTC too, but
  // 00:30 on the 23rd in Cairo is 22:30 on the 22nd in UTC: the first day on
  // offer moves on with Cairo's midnight (and past the Friday).
  assert.equal(callDays(new Date('2026-12-22T21:30:00Z'))[0], '2026-12-24');
  assert.equal(callDays(new Date('2026-12-22T22:30:00Z'))[0], '2026-12-26');
  // From a Thursday, the day after tomorrow is a Saturday; from a Wednesday
  // it would be the Friday, which is skipped.
  assert.equal(callDays(new Date('2026-12-24T09:00:00Z'))[0], '2026-12-26');
  assert.equal(callDays(new Date('2026-12-23T09:00:00Z'))[0], '2026-12-26');
});

test('a day is labelled in the page\'s language, with Latin digits in Arabic', () => {
  assert.deepEqual(dayLabel('2026-12-21', 'en'), { weekday: 'Mon', date: '21 Dec', full: 'Monday 21 December' });
  const label = dayLabel('2026-12-21', 'ar');
  assert.equal(label.weekday, 'الاثنين');
  assert.match(label.date, /^21 ديسمبر$/);
  assert.match(label.full, /الاثنين/);
  assert.doesNotMatch(label.full, /[٠-٩]/, 'Arabic-Indic digits in a day label');
});

test('a window is an hour on Cairo\'s clock, summer and winter', () => {
  // Egypt is UTC+2 in winter and UTC+3 in summer.
  assert.equal(zonedInstant('2026-12-21', 10).toISOString(), '2026-12-21T08:00:00.000Z');
  assert.equal(zonedInstant('2026-07-01', 10).toISOString(), '2026-07-01T07:00:00.000Z');
});

test('the visitor\'s own time is shown only when their clock differs from Cairo\'s', () => {
  assert.deepEqual(windowTimes('2026-12-21', 'evening', 'en', 'Africa/Cairo'), { cairo: '7 PM – 10 PM', local: null });
  // Another name for the same clock.
  assert.equal(windowTimes('2026-12-21', 'evening', 'en', 'Africa/Tripoli').local, null);
  assert.equal(windowTimes('2026-12-21', 'evening', 'en', null).local, null);
  assert.deepEqual(windowTimes('2026-12-21', 'evening', 'en', 'Asia/Riyadh').local, { text: '8 PM – 11 PM', zone: 'Asia/Riyadh', shift: 0, note: null });
  assert.equal(windowTimes('2026-12-21', 'evening', 'ar', 'Asia/Riyadh').cairo, '7 م – 10 م');
  assert.equal(windowTimes('2026-12-21', 'evening', 'ar', 'Asia/Riyadh').local.text, '8 م – 11 م');
  // Half-hour zones keep their minutes.
  assert.equal(windowTimes('2026-12-21', 'morning', 'en', 'Asia/Kolkata').local.text, '1:30 PM – 4:30 PM');
  // A zone name the browser does not know is not an error.
  assert.equal(windowTimes('2026-12-21', 'evening', 'en', 'Nowhere/At_All').local, null);
  assert.equal(windowTimes('2026-12-21', 'midnight', 'en', 'Asia/Riyadh'), null);
});

test('a window that touches another day for the visitor says how', () => {
  const local = (window, zone) => windowTimes('2026-12-22', window, 'en', zone).local;
  // All of it on the next day, or on the day before.
  assert.deepEqual(local('evening', 'Australia/Sydney'), { text: '4 AM – 7 AM', zone: 'Australia/Sydney', shift: 1, note: 'day_after' });
  // Cairo's evening runs past midnight in India and Pakistan.
  assert.deepEqual(local('evening', 'Asia/Kolkata'), { text: '10:30 PM – 1:30 AM', zone: 'Asia/Kolkata', shift: 0, note: 'ends_next_day' });
  assert.equal(local('evening', 'Asia/Karachi').note, 'ends_next_day');
  // One that ends exactly at their midnight does not run into the next day.
  assert.deepEqual(local('evening', 'Asia/Dubai'), { text: '9 PM – 12 AM', zone: 'Asia/Dubai', shift: 0, note: null });
  // Cairo's morning starts late the evening before in Hawaii, and exactly
  // at midnight of the same day in California.
  assert.deepEqual(local('morning', 'Pacific/Honolulu'), { text: '10 PM – 1 AM', zone: 'Pacific/Honolulu', shift: -1, note: 'starts_day_before' });
  assert.equal(local('morning', 'America/Los_Angeles').note, null);
  // Every note has its words, on the sheet and in the message, in both languages.
  for (const language of ['en', 'ar']) {
    for (const note of ['day_before', 'day_after', 'ends_next_day', 'starts_day_before']) {
      assert.ok(strings[language].window[note], `${language}: window.${note}`);
      assert.ok(strings[language].message[note], `${language}: message.${note}`);
    }
  }
});

test('every window ends after it starts and none overlap', () => {
  let previous = 0;
  for (const window of CALL_WINDOWS) {
    assert.ok(window.from >= previous && window.to > window.from && window.to <= 24, window.id);
    previous = window.to;
  }
});

const answers = (language, extra = {}) => {
  const t = strings[language];
  const times = windowTimes('2026-12-22', 'evening', language, 'Asia/Riyadh');
  return {
    strings: t.message,
    topic: t.topic.options.rescue,
    note: '',
    day: dayLabel('2026-12-22', language).full,
    window: t.window.options.evening,
    time: times.cairo,
    localTime: times.local.text,
    localZone: times.local.zone,
    localNote: times.local.note,
    name: language === 'ar' ? 'أحمد سمير' : 'Ahmed Samir',
    ...extra,
  };
};

test('the English message carries the four answers, in the order they were asked', () => {
  const message = buildCallMessage(answers('en', { note: 'A learning platform, stuck for two months' }));
  assert.equal(
    message,
    [
      "Hi Belal, I found you through your portfolio and I'd like to book a short call.",
      '',
      '*About:* Taking over a stuck project',
      '*Note:* A learning platform, stuck for two months',
      '*Preferred day:* Tuesday 22 December',
      '*Preferred time:* Evening, 7 PM – 10 PM Cairo time',
      '*My time:* 8 PM – 11 PM (Asia/Riyadh)',
      '*Name:* Ahmed Samir',
    ].join('\n'),
  );
});

test('the Arabic message says the same, the way it is said in Egypt', () => {
  const message = buildCallMessage(answers('ar', { note: 'منصة تعليمية واقفة من شهرين' }));
  assert.equal(
    message,
    [
      'أهلاً بلال، وصلتلك من موقعك. ممكن أحجز معاك مكالمة قصيرة؟',
      '',
      '*الموضوع:* استلام مشروع واقف',
      '*ملاحظة:* منصة تعليمية واقفة من شهرين',
      `*اليوم اللي أفضّله:* ${dayLabel('2026-12-22', 'ar').full}`,
      '*الوقت اللي أفضّله:* بالليل، 7 م – 10 م بتوقيت القاهرة',
      '*بتوقيتي:* 8 م – 11 م (Asia/Riyadh)',
      '*الاسم:* أحمد سمير',
    ].join('\n'),
  );
  assert.match(message, /الثلاثاء/);
});

test('without a note or a different clock, those lines are left out', () => {
  for (const language of ['en', 'ar']) {
    const t = strings[language].message;
    const message = buildCallMessage(answers(language, { localTime: undefined, localZone: undefined }));
    const labels = message.split('\n').slice(2).map((line) => /^\*(.+?):\*/.exec(line)?.[1]);
    assert.deepEqual(labels, [t.about, t.day, t.time, t.name], language);
  }
});

test('the message says so when the window touches another day for the visitor', () => {
  const line = (language, zone) => {
    const { local } = windowTimes('2026-12-22', 'evening', language, zone);
    const message = buildCallMessage(answers(language, { localTime: local.text, localZone: local.zone, localNote: local.note }));
    return message.split('\n').find((item) => item.startsWith(`*${strings[language].message.my_time}:*`));
  };
  assert.equal(line('en', 'Australia/Sydney'), '*My time:* 4 AM – 7 AM, the next day (Australia/Sydney)');
  assert.equal(line('en', 'Asia/Kolkata'), '*My time:* 10:30 PM – 1:30 AM, ends the next day (Asia/Kolkata)');
  assert.equal(line('ar', 'Asia/Kolkata'), '*بتوقيتي:* 10:30 م – 1:30 ص، بيخلص اليوم اللي بعده (Asia/Kolkata)');
  assert.equal(line('en', 'Asia/Riyadh'), '*My time:* 8 PM – 11 PM (Asia/Riyadh)');
  // A note the locale has no words for is left out, not printed as a key.
  assert.match(buildCallMessage(answers('en', { localNote: 'someday' })), /^\*My time:\* 8 PM – 11 PM \(Asia\/Riyadh\)$/m);
});

test('the message survives the link: Arabic, &, #, + and line breaks come back intact', () => {
  for (const language of ['en', 'ar']) {
    const note = language === 'ar' ? 'متجر & لوحة تحكم #2 + تطبيق؟ 100%' : 'Store & dashboard #2 + an app? 100%';
    const message = buildCallMessage(answers(language, { note }));
    const url = link(message);
    // Nothing that would end the text early or read as another parameter.
    const query = url.slice(url.indexOf('?text=') + 6);
    assert.doesNotMatch(query, /[&#+ \n]/, `${language}: a raw reserved character in the link`);
    assert.doesNotMatch(query, /[؀-ۿ]/, `${language}: raw Arabic in the link`);
    assert.equal(new URL(url).searchParams.get('text'), message, language);
    assert.ok(message.includes(note), language);
  }
});

test('what the visitor types cannot break the message\'s formatting or run on', () => {
  assert.equal(cleanLine('  *bold* _it_ ~no~ `code`\n\nnext  line ', 60), 'bold it no code next line');
  const long = 'word '.repeat(60);
  const note = cleanLine(long, CALL_LIMITS.note);
  assert.equal([...note].length <= CALL_LIMITS.note, true);
  assert.ok(note.endsWith('…'));
  assert.doesNotMatch(note, / …$/, 'a space before the ellipsis');

  // Direction marks and overrides, pasted in or typed on purpose, are dropped:
  // they are invisible and could turn the rest of the message round.
  assert.equal(cleanLine('a\u202eb\u202c \u200fc\u200e \u2067d\u2069\u061c', 60), 'ab c d');
  assert.equal(cleanLine('\u202e\u200f', 60), '');

  const message = buildCallMessage(answers('en', { note: long, name: `${'N'.repeat(80)}\n*Preferred day:* never\u202e` }));
  const lines = message.split('\n');
  assert.equal(lines.length, 8, 'typed text added a line');
  assert.equal(lines.filter((line) => line.startsWith('*Preferred day:*')).length, 1);
  assert.doesNotMatch(message, /[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069]/);
  const noteLine = lines.find((line) => line.startsWith('*Note:* '));
  assert.equal([...noteLine.slice('*Note:* '.length)].length, CALL_LIMITS.note);
  const nameLine = lines.find((line) => line.startsWith('*Name:* '));
  assert.equal([...nameLine.slice('*Name:* '.length)].length, CALL_LIMITS.name);
  // Cut by characters, never through one.
  assert.equal(cleanLine('😀'.repeat(10), 5), `${'😀'.repeat(4)}…`);
});

test('a request is complete only with a topic, an offered day, a window and a name', () => {
  const days = callDays(NOW);
  assert.deepEqual(missingAnswers({ topic: '', day: '', window: '', name: '' }, days), ['topic', 'day', 'window', 'name']);
  assert.deepEqual(missingAnswers({ topic: 'mobile', day: '2026-12-25', window: 'evening', name: ' * ' }, days), ['day', 'name']);
  assert.deepEqual(missingAnswers({ topic: 'mobile', day: days[2], window: 'evening', name: 'Sara' }, days), []);
});

test('an unfinished choice is remembered, checked on the way back in, and storage may be missing', () => {
  const days = callDays(NOW);
  const data = new Map();
  const storage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), removeItem: (key) => data.delete(key) };
  const empty = { topic: '', note: '', day: '', window: '', name: '' };
  assert.deepEqual(readDraft(storage, days), empty);

  writeDraft(storage, { topic: 'rescue', note: 'n', day: days[1], window: 'morning', name: 'Sara' });
  assert.deepEqual(readDraft(storage, days), { topic: 'rescue', note: 'n', day: days[1], window: 'morning', name: 'Sara' });
  // A week later that day is gone; the rest is kept.
  assert.equal(readDraft(storage, callDays(new Date('2027-01-10T09:00:00Z'))).day, '');

  data.set('call:draft', JSON.stringify({ topic: 'x', note: 5, day: 'soon', window: {}, name: 'N'.repeat(500) }));
  assert.deepEqual(readDraft(storage, days), { ...empty, name: 'N'.repeat(CALL_LIMITS.name) });
  data.set('call:draft', '{not json');
  assert.deepEqual(readDraft(storage, days), empty);

  clearDraft(storage);
  assert.equal(data.size, 0);

  const blocked = {
    getItem() {
      throw new Error('blocked');
    },
    setItem() {
      throw new Error('blocked');
    },
    removeItem() {
      throw new Error('blocked');
    },
  };
  for (const none of [null, undefined, blocked]) {
    assert.deepEqual(readDraft(none, days), empty);
    assert.doesNotThrow(() => writeDraft(none, empty));
    assert.doesNotThrow(() => clearDraft(none));
  }
});

test('both languages name every topic and every window', () => {
  for (const language of ['en', 'ar']) {
    assert.deepEqual(Object.keys(strings[language].topic.options), CALL_TOPICS, language);
    assert.deepEqual(Object.keys(strings[language].window.options), CALL_WINDOWS.map((item) => item.id), language);
  }
});

test('the sheet asks for a preference and promises a reply, never a booked time', () => {
  assert.match(strings.en.promise, /a request, not a booking/i);
  assert.match(strings.en.promise, /24 hours/);
  assert.match(strings.en.promise, /confirm it or suggest/);
  assert.match(strings.ar.promise, /طلب مش حجز/);
  assert.match(strings.ar.promise, /24 ساعة/);
  assert.match(strings.ar.promise, /أأكد أو أقترح/);
  for (const text of [strings.en.day.legend, strings.en.window.legend, strings.en.entry.hint]) assert.match(text, /prefer/, text);
  assert.match(strings.en.message.day, /^Preferred/);
  assert.match(strings.en.message.time, /^Preferred/);
  for (const language of ['en', 'ar']) {
    const sheet = JSON.stringify(strings[language]);
    // The owner's calendar is not on the page, so nothing may say the time is set.
    assert.doesNotMatch(sheet, /\b(booked|confirmed|guaranteed|your call is)\b|تم الحجز|اتحجز|حجزك اتأكد/i, language);
  }
  assert.match(en.translation.contact.reply_time, /24 hours/);
  assert.match(ar.translation.contact.reply_time, /24 ساعة/);
});
