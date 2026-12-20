// "Book a call" in a real browser, against a running production server: the
// sheet opens from its buttons, behaves as a modal dialog, refuses an
// incomplete request aloud, and hands WhatsApp the message in the page's
// language. When the sheet's own code cannot be fetched, the visitor lands on
// the contact form. The message itself is covered in tests/unit/book-call.test.mjs.
//
//   npm run build && npx next start -p 3000 &
//   npm run test:browser          # BASE_URL (default http://127.0.0.1:3000), CHROME_PATH
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const BASE = (process.env.BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
const CHROME = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((candidate) => candidate && existsSync(candidate));

const puppeteer = await import('puppeteer-core').then((mod) => mod.default, () => null);
const up = await fetch(`${BASE}/robots.txt`).then((res) => res.ok, () => false);
const skip = !up ? `no server at ${BASE}` : !puppeteer ? 'puppeteer-core not installed' : !CHROME ? 'no Chrome found' : false;

if (skip && process.env.CI) throw new Error(`Book-a-call browser test cannot run in CI: ${skip}.`);

const browser = skip ? null : await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] });
test.after(() => browser?.close());

const settle = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

/** Opens `path`; WhatsApp is never really opened: the link is kept in window.__whatsapp. */
const open = async (path, { mobile = false, timezone = 'Asia/Riyadh', blockSession = false } = {}) => {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  await page.setViewport(mobile ? { width: 390, height: 844, isMobile: true, hasTouch: true } : { width: 1280, height: 860 });
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.emulateTimezone(timezone);
  await page.evaluateOnNewDocument((blockSession) => {
    window.open = (url) => {
      window.__whatsapp = url;
      return null;
    };
    if (blockSession) {
      Object.defineProperty(window, 'sessionStorage', {
        get() {
          throw new DOMException('The operation is insecure.', 'SecurityError');
        },
      });
    }
  }, blockSession);
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle2' });
  await settle(700);
  return { page, errors, close: () => context.close() };
};

const openSheet = async (page, selector = '.call-quiet') => {
  await page.evaluate((selector) => {
    const button = [...document.querySelectorAll(selector)].find((el) => el.offsetParent !== null) ?? document.querySelector(selector);
    button.focus();
    button.click();
  }, selector);
  await page.waitForSelector('.call-sheet[role="dialog"]', { timeout: 15000 });
  await settle(600);
};

const fill = async (page, name) => {
  await page.evaluate(() => {
    document.querySelectorAll('[data-field="topic"] input[type="radio"]')[2].click();
    document.querySelectorAll('[data-field="day"] input')[1].click();
    document.querySelectorAll('[data-field="window"] input')[2].click();
  });
  await page.type('[data-field="name"] input', name);
};

const sentText = (page) => page.evaluate(() => (window.__whatsapp ? new URL(window.__whatsapp).searchParams.get('text') : null));

test('the sheet is a modal dialog: labelled, focused, the page behind it inert, Escape gives focus back', { skip }, async () => {
  const { page, errors, close } = await open('/');
  await openSheet(page);
  const opened = await page.evaluate(() => {
    const dialog = document.querySelector('.call-sheet');
    return {
      modal: dialog.getAttribute('aria-modal'),
      title: document.getElementById(dialog.getAttribute('aria-labelledby'))?.textContent,
      described: !!document.getElementById(dialog.getAttribute('aria-describedby'))?.textContent,
      focusInside: dialog.contains(document.activeElement),
      mainInert: document.querySelector('#main').closest('[inert]') !== null,
      locked: document.documentElement.hasAttribute('data-sheet-open'),
      groups: [...dialog.querySelectorAll('[role="radiogroup"]')].map((group) => ({
        named: !!document.getElementById(group.getAttribute('aria-labelledby'))?.textContent,
        radios: group.querySelectorAll('input[type="radio"]').length,
      })),
    };
  });
  assert.equal(opened.modal, 'true');
  assert.equal(opened.title, 'Book a short call');
  assert.ok(opened.described && opened.focusInside && opened.mainInert && opened.locked, JSON.stringify(opened));
  assert.deepEqual(opened.groups, [{ named: true, radios: 4 }, { named: true, radios: 10 }, { named: true, radios: 3 }]);

  // The day and the time are asked as a preference, and the first day on
  // offer is never today or tomorrow (counted on Cairo's calendar).
  const asked = await page.evaluate(() => {
    const dialog = document.querySelector('.call-sheet');
    const cairo = (daysAhead) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo' }).format(Date.now() + daysAhead * 86400000);
    return {
      legends: [...dialog.querySelectorAll('[role="radiogroup"]')].map((group) => document.getElementById(group.getAttribute('aria-labelledby')).textContent),
      promise: dialog.querySelector('.call-promise')?.textContent ?? dialog.textContent,
      days: [...dialog.querySelectorAll('[data-field="day"] input')].map((input) => input.value),
      today: cairo(0),
      tomorrow: cairo(1),
    };
  });
  assert.match(asked.legends[1], /Which day would you prefer\?/);
  assert.match(asked.legends[2], /What time of day do you prefer\?/);
  assert.match(asked.promise, /This is a request, not a booking\./);
  assert.ok(!asked.days.includes(asked.today) && !asked.days.includes(asked.tomorrow), `today or tomorrow is offered: ${asked.days[0]}`);
  assert.ok(asked.days[0] > asked.tomorrow);

  // Tab never leaves the sheet.
  for (let i = 0; i < 12; i += 1) await page.keyboard.press('Tab');
  assert.ok(await page.evaluate(() => document.querySelector('.call-sheet').contains(document.activeElement)), 'Tab left the dialog');

  await page.keyboard.press('Escape');
  await page.waitForSelector('.call-sheet', { hidden: true, timeout: 5000 });
  await settle(300);
  const closed = await page.evaluate(() => ({
    opener: document.activeElement?.classList.contains('call-quiet'),
    inert: document.querySelectorAll('body > [inert]').length,
    locked: document.documentElement.hasAttribute('data-sheet-open'),
  }));
  assert.deepEqual(closed, { opener: true, inert: 0, locked: false });
  assert.deepEqual(errors, []);
  await close();
});

test('an incomplete request is refused aloud and nothing is opened; the arrow keys answer a question', { skip }, async () => {
  const { page, errors, close } = await open('/');
  await openSheet(page);
  await page.click('.call-submit');
  await settle(200);
  const refused = await page.evaluate(() => ({
    alert: document.querySelector('.call-sheet [role="alert"]').textContent,
    invalid: [...document.querySelectorAll('.call-sheet [aria-invalid="true"]')].length,
    errors: [...document.querySelectorAll('.call-error')].map((el) => el.textContent),
    described: [...document.querySelectorAll('.call-sheet [aria-invalid="true"]')].every((el) => document.getElementById(el.getAttribute('aria-describedby'))),
    focus: document.activeElement?.closest('[data-field]')?.getAttribute('data-field'),
    opened: window.__whatsapp ?? null,
  }));
  assert.match(refused.alert, /Still needed: what the call is about, a day, a time of day, your name\./);
  assert.equal(refused.invalid, 4);
  assert.equal(refused.errors.length, 4);
  assert.ok(refused.described);
  assert.equal(refused.focus, 'topic');
  assert.equal(refused.opened, null);

  // Focus is on the first topic: the arrow keys choose, as on any radio group.
  await page.keyboard.press('ArrowDown');
  const chosen = await page.evaluate(() => ({
    topic: document.querySelector('[data-field="topic"] input:checked')?.value,
    stillInvalid: document.querySelector('[data-field="topic"] [role="radiogroup"]').getAttribute('aria-invalid'),
    alert: document.querySelector('.call-sheet [role="alert"]').textContent,
  }));
  assert.equal(chosen.topic, 'mobile');
  assert.equal(chosen.stillInvalid, null);
  assert.doesNotMatch(chosen.alert, /what the call is about/);
  assert.deepEqual(errors, []);
  await close();
});

test('a complete request opens WhatsApp with the answers, in English', { skip }, async () => {
  const { page, errors, close } = await open('/');
  await openSheet(page);
  await page.type('[data-field="topic"] input[type="text"]', 'Store & dashboard #2');
  await fill(page, 'Ahmed Samir');
  await page.click('.call-submit');
  await settle(300);
  const url = await page.evaluate(() => window.__whatsapp);
  assert.match(url, /^https:\/\/wa\.me\/\d+\?text=/);
  const lines = (await sentText(page)).split('\n');
  assert.match(lines[0], /^Hi Belal, .*book a short call\.$/);
  assert.deepEqual(
    lines.slice(2).map((line) => line.replace(/:\*.*$/, ':*')),
    ['*About:*', '*Note:*', '*Preferred day:*', '*Preferred time:*', '*My time:*', '*Name:*'],
  );
  assert.equal(lines[2], '*About:* Taking over a stuck project');
  assert.equal(lines[3], '*Note:* Store & dashboard #2');
  assert.equal(lines[5], '*Preferred time:* Evening, 7 PM – 10 PM Cairo time');
  assert.equal(lines[6], '*My time:* 8 PM – 11 PM (Asia/Riyadh)');
  assert.equal(lines[7], '*Name:* Ahmed Samir');

  // The sheet now says what happens next and shows what was written.
  const after = await page.evaluate(() => ({
    title: document.querySelector('.call-title').textContent,
    preview: document.querySelector('.call-bubble').textContent,
    again: new URL(document.querySelector('.call-sent-actions a').href).searchParams.get('text'),
    draft: sessionStorage.getItem('call:draft'),
  }));
  assert.match(after.title, /press send/i);
  assert.match(after.preview, /Ahmed Samir/);
  assert.equal(after.again, lines.join('\n'), 'the link in the sheet is not the one that was opened');
  assert.equal(after.draft, null);
  assert.deepEqual(errors, []);
  await close();
});

test('on a phone in Arabic it is a bottom sheet, and the message is in Arabic', { skip }, async () => {
  const { page, errors, close } = await open('/ar', { mobile: true, timezone: 'Africa/Cairo' });
  await openSheet(page);
  const sheet = await page.evaluate(() => {
    const dialog = document.querySelector('.call-sheet');
    const box = dialog.getBoundingClientRect();
    return {
      title: document.getElementById(dialog.getAttribute('aria-labelledby')).textContent,
      atBottom: Math.round(box.bottom) === window.innerHeight,
      fullWidth: Math.round(box.width) === window.innerWidth,
      direction: getComputedStyle(dialog).direction,
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      smallTargets: [...dialog.querySelectorAll('.call-chip, button, .call-alt a')]
        .filter((el) => el.offsetParent !== null)
        .map((el) => el.getBoundingClientRect())
        .filter((rect) => rect.height < 44 || rect.width < 44).length,
      // In Cairo itself there is no second clock to show.
      localTimes: dialog.querySelectorAll('.call-time-local').length,
    };
  });
  assert.equal(sheet.title, 'احجز مكالمة قصيرة');
  assert.deepEqual({ ...sheet, title: undefined }, { title: undefined, atBottom: true, fullWidth: true, direction: 'rtl', overflow: false, smallTargets: 0, localTimes: 0 });

  await fill(page, 'أحمد سمير');
  await page.evaluate(() => document.querySelector('.call-submit').click());
  await settle(300);
  const lines = (await sentText(page)).split('\n');
  assert.match(lines[0], /^أهلاً بلال، .*أحجز معاك مكالمة قصيرة؟$/);
  assert.equal(lines[2], '*الموضوع:* استلام مشروع واقف');
  assert.match(lines[3], /^\*اليوم اللي أفضّله:\* /);
  assert.equal(lines[4], '*الوقت اللي أفضّله:* بالليل، 7 م – 10 م بتوقيت القاهرة');
  assert.equal(lines[5], '*الاسم:* أحمد سمير');
  assert.equal(lines.length, 6);
  assert.deepEqual(errors, []);
  await close();
});

test('an unfinished choice is still there when the sheet is opened again', { skip }, async () => {
  const { page, errors, close } = await open('/');
  await openSheet(page);
  await fill(page, 'Sara');
  await page.keyboard.press('Escape');
  await page.waitForSelector('.call-sheet', { hidden: true, timeout: 5000 });
  await openSheet(page);
  const kept = await page.evaluate(() => ({
    topic: document.querySelector('[data-field="topic"] input:checked')?.value,
    window: document.querySelector('[data-field="window"] input:checked')?.value,
    day: !!document.querySelector('[data-field="day"] input:checked'),
    name: document.querySelector('[data-field="name"] input').value,
  }));
  assert.deepEqual(kept, { topic: 'rescue', window: 'evening', day: true, name: 'Sara' });
  assert.deepEqual(errors, []);
  await close();
});

test('with sessionStorage blocked the sheet still works', { skip }, async () => {
  const { page, errors, close } = await open('/', { blockSession: true });
  await openSheet(page);
  await fill(page, 'Sara');
  await page.click('.call-submit');
  await settle(300);
  assert.match(await sentText(page), /\*Name:\* Sara$/);
  assert.deepEqual(errors, []);
  await close();
});

test('the contact section, the phone contact sheet and the command palette all open it', { skip }, async () => {
  const desktop = await open('/');
  await openSheet(desktop.page, '.call-entry-plate button');
  await desktop.page.keyboard.press('Escape');
  await desktop.page.waitForSelector('.call-sheet', { hidden: true, timeout: 5000 });
  await desktop.page.keyboard.down('Control');
  await desktop.page.keyboard.press('k');
  await desktop.page.keyboard.up('Control');
  await desktop.page.waitForSelector('#cmdk-call', { timeout: 10000 });
  // "book" finds it first, ahead of rows that only contain the word, so
  // Enter alone opens the sheet.
  await desktop.page.keyboard.type('book');
  await settle(200);
  const found = await desktop.page.evaluate(() => {
    const options = [...document.querySelectorAll('[id^="cmdk-"][role="option"]')];
    return { first: options[0]?.id, active: options.find((el) => el.getAttribute('aria-selected') === 'true')?.id, count: options.length };
  });
  assert.equal(found.first, 'cmdk-call', JSON.stringify(found));
  assert.equal(found.active, 'cmdk-call');
  await desktop.page.keyboard.press('Enter');
  await desktop.page.waitForSelector('.call-sheet[role="dialog"]', { timeout: 15000 });
  assert.deepEqual(desktop.errors, []);
  await desktop.close();

  const phone = await open('/services', { mobile: true });
  await phone.page.evaluate(() => document.querySelector('#tabbar-contact').click());
  await phone.page.waitForSelector('#contact-sheet', { timeout: 10000 });
  await settle(400);
  const row = await phone.page.evaluate(() => {
    const row = [...document.querySelectorAll('#contact-sheet button')].find((el) => el.textContent.includes('Book a call'));
    // Its hint is one line that fits: nothing is cut off with an ellipsis.
    const hint = [...row.querySelectorAll('.truncate')].find((el) => el.textContent.includes('Pick a day and time'));
    const fits = !!hint && hint.scrollWidth <= hint.clientWidth;
    row.click();
    return { hint: hint?.textContent ?? null, fits };
  });
  assert.deepEqual(row, { hint: 'Pick a day and time', fits: true });
  await phone.page.waitForSelector('.call-sheet[role="dialog"]', { timeout: 15000 });
  await settle(600);
  assert.equal(await phone.page.evaluate(() => document.querySelector('#contact-sheet')), null, 'the contact sheet stayed open under it');
  assert.deepEqual(phone.errors, []);
  await phone.close();
});

/** From now on, every script the page asks for fails, as it does offline or after a deploy replaced the file. */
const blockScripts = async (page) => {
  const blocked = [];
  let navigating = false;
  // The site's service worker would answer from its cache, out of reach.
  await page.setBypassServiceWorker(true);
  await page.setRequestInterception(true);
  page.on('request', (request) => {
    // The page the fallback goes to loads as usual.
    if (request.isNavigationRequest()) navigating = true;
    if (!navigating && request.resourceType() === 'script') {
      blocked.push(request.url());
      request.abort('failed');
    } else {
      request.continue();
    }
  });
  return blocked;
};

// The browser's own line about the request we failed on purpose.
const real = (errors) => errors.filter((text) => !/Failed to load resource/.test(text));

test('when the sheet cannot be fetched, the visitor is taken to the contact form and the page stays up', { skip }, async () => {
  const { page, errors, close } = await open('/');
  const blocked = await blockScripts(page);
  await page.evaluate(() => {
    window.__sameDocument = true;
    const button = [...document.querySelectorAll('.call-quiet')].find((el) => el.offsetParent !== null);
    button.focus();
    button.click();
  });
  await page.waitForFunction(() => window.location.hash === '#contact', { timeout: 15000 });
  await settle(900);
  const after = await page.evaluate(() => {
    const contact = document.getElementById('contact').getBoundingClientRect();
    return {
      sameDocument: window.__sameDocument === true,
      sheet: !!document.querySelector('.call-sheet'),
      main: !!document.querySelector('#main'),
      form: !!document.querySelector('#contact form'),
      contactInView: contact.top < window.innerHeight && contact.bottom > 0,
      inert: document.querySelectorAll('body > [inert]').length,
      locked: document.documentElement.hasAttribute('data-sheet-open'),
    };
  });
  assert.ok(blocked.length >= 1, 'the sheet asked for no script: nothing was blocked');
  assert.deepEqual(after, { sameDocument: true, sheet: false, main: true, form: true, contactInView: true, inert: 0, locked: false });
  assert.deepEqual(real(errors), []);

  // Asking again does the same, rather than nothing.
  await page.evaluate(() => {
    window.scrollTo(0, 0);
    history.replaceState(null, '', window.location.pathname);
  });
  await settle(900);
  await page.evaluate(() => [...document.querySelectorAll('.call-quiet')].find((el) => el.offsetParent !== null).click());
  await page.waitForFunction(() => window.location.hash === '#contact', { timeout: 15000 });
  assert.deepEqual(real(errors), []);
  await close();
});

test('from a page without the form, in Arabic, the same failure leads to the Arabic home page\'s form', { skip }, async () => {
  const { page, errors, close } = await open('/ar/cv', { mobile: true });
  await page.evaluate(() => document.querySelector('#tabbar-contact').click());
  await page.waitForSelector('#contact-sheet', { timeout: 10000 });
  await settle(400);
  const blocked = await blockScripts(page);
  const hint = await page.evaluate(() => {
    const row = [...document.querySelectorAll('#contact-sheet button')].find((el) => el.textContent.includes('احجز مكالمة'));
    const hint = row.querySelector('.truncate:last-of-type')?.textContent ?? row.textContent;
    row.click();
    return hint;
  });
  assert.match(hint, /اختار اليوم والوقت/);
  await page.waitForFunction(() => window.location.pathname === '/ar' && window.location.hash === '#contact', { timeout: 20000 });
  assert.ok(blocked.length >= 1, 'the sheet asked for no script: nothing was blocked');
  await page.waitForSelector('#contact form', { timeout: 15000 });
  assert.equal(await page.evaluate(() => document.documentElement.lang), 'ar');
  assert.deepEqual(real(errors), []);
  await close();
});

test('"Use the contact form" leads to this page\'s own form when it has one', { skip }, async () => {
  const home = await open('/ar');
  await openSheet(home.page);
  assert.equal(await home.page.evaluate(() => document.querySelector('.call-alt a').getAttribute('href')), '#contact');
  await home.close();

  const other = await open('/ar/cv', { mobile: true });
  await other.page.evaluate(() => document.querySelector('#tabbar-contact').click());
  await other.page.waitForSelector('#contact-sheet', { timeout: 10000 });
  await settle(400);
  await other.page.evaluate(() => [...document.querySelectorAll('#contact-sheet button')].find((el) => el.textContent.includes('احجز مكالمة')).click());
  await other.page.waitForSelector('.call-sheet[role="dialog"]', { timeout: 15000 });
  assert.equal(await other.page.evaluate(() => document.querySelector('.call-alt a').getAttribute('href')), '/ar#contact');
  await other.close();
});
