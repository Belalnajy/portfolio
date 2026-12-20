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

test('the days on offer start tomorrow in Cairo, skip Fridays and number ten', () => {
  const days = callDays(NOW);
  assert.equal(days.length, 10);
  assert.equal(days[0], '2026-12-21');
  assert.ok(!days.includes('2026-12-25'), 'Friday 25 December is offered');
  assert.deepEqual(days.slice(3, 5), ['2026-12-24', '2026-12-26']);
  for (const day of days) assert.notEqual(new Date(`${day}T12:00:00Z`).getUTCDay(), 5, `${day} is a Friday`);
  assert.deepEqual([...days].sort(), days, 'the days are not in order');
});

test('"tomorrow" is counted on Cairo\'s calendar, not on UTC\'s', () => {
  // 23:30 on Thursday 24 December in Cairo is still the 24th in UTC too, but
  // 00:30 on the 25th in Cairo is 22:30 on the 24th in UTC.
  assert.equal(callDays(new Date('2026-12-24T21:30:00Z'))[0], '2026-12-26');
  assert.equal(callDays(new Date('2026-12-24T22:30:00Z'))[0], '2026-12-26');
  assert.equal(callDays(new Date('2026-12-25T22:30:00Z'))[0], '2026-12-27');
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
  assert.deepEqual(windowTimes('2026-12-21', 'evening', 'en', 'Asia/Riyadh').local, { text: '8 PM – 11 PM', zone: 'Asia/Riyadh', shift: 0 });
  assert.equal(windowTimes('2026-12-21', 'evening', 'ar', 'Asia/Riyadh').cairo, '7 م – 10 م');
  assert.equal(windowTimes('2026-12-21', 'evening', 'ar', 'Asia/Riyadh').local.text, '8 م – 11 م');
  // Half-hour zones keep their minutes; a window that starts tomorrow says so.
  assert.equal(windowTimes('2026-12-21', 'morning', 'en', 'Asia/Kolkata').local.text, '1:30 PM – 4:30 PM');
  assert.equal(windowTimes('2026-12-21', 'evening', 'en', 'Australia/Sydney').local.shift, 1);
  // A zone name the browser does not know is not an error.
  assert.equal(windowTimes('2026-12-21', 'evening', 'en', 'Nowhere/At_All').local, null);
  assert.equal(windowTimes('2026-12-21', 'midnight', 'en', 'Asia/Riyadh'), null);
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
    localShift: times.local.shift,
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
      '*Day:* Tuesday 22 December',
      '*Time:* Evening, 7 PM – 10 PM Cairo time',
      '*My time:* 8 PM – 11 PM (Asia/Riyadh)',
      '*Name:* Ahmed Samir',
    ].join('\n'),
  );
});

test('the Arabic message says the same, in Arabic', () => {
  const message = buildCallMessage(answers('ar', { note: 'منصة تعليمية متوقفة من شهرين' }));
  assert.equal(
    message,
    [
      'مرحباً بلال، تواصلت معك من خلال موقعك، وأود حجز مكالمة قصيرة معك.',
      '',
      '*الموضوع:* استلام مشروع متوقف',
      '*ملاحظة:* منصة تعليمية متوقفة من شهرين',
      `*اليوم:* ${dayLabel('2026-12-22', 'ar').full}`,
      '*الوقت:* المساء، 7 م – 10 م بتوقيت القاهرة',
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

test('a window that falls on another day for the visitor says which', () => {
  const message = buildCallMessage(answers('en', { localTime: '4 AM – 7 AM', localZone: 'Australia/Sydney', localShift: 1 }));
  assert.match(message, /^\*My time:\* 4 AM – 7 AM the next day \(Australia\/Sydney\)$/m);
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

  const message = buildCallMessage(answers('en', { note: long, name: `${'N'.repeat(80)}\n*Day:* never` }));
  const lines = message.split('\n');
  assert.equal(lines.length, 8, 'typed text added a line');
  assert.equal(lines.filter((line) => line.startsWith('*Day:*')).length, 1);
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

test('the promise before the button is the site\'s own: a request, confirmed by reply, within 24 hours', () => {
  assert.match(strings.en.promise, /request/i);
  assert.match(strings.en.promise, /24 hours/);
  assert.match(strings.ar.promise, /طلب/);
  assert.match(strings.ar.promise, /24 ساعة/);
  assert.match(en.translation.contact.reply_time, /24 hours/);
  assert.match(ar.translation.contact.reply_time, /24 ساعة/);
});
