import { afterAll, beforeAll, expect, test } from 'bun:test';
import path from 'node:path';
import { chromium } from 'playwright';
import { serve } from './serve';

const ROOT = path.resolve(import.meta.dir, '..');
const SLOW_MS = 90_000;

let site: Awaited<ReturnType<typeof serve>>;

function pngWidth(png: Buffer): number {
  return png.readUInt32BE(16);
}

beforeAll(async () => {
  site = await serve(['react-router', 'dev'], ROOT);
}, SLOW_MS);

afterAll(() => site.stop());

test.concurrent('saves an example as a PNG at twice its size', async () => {
  const response = await fetch(`${site.origin}/__shoot/message/reply?theme=dark`);
  const png = Buffer.from(await response.arrayBuffer());
  expect(response.headers.get('content-type')).toBe('image/png');
  expect(pngWidth(png)).toBe(560 * 2);
}, SLOW_MS);

test.concurrent('rejects an unknown example and an unknown theme', async () => {
  const [example, theme] = await Promise.all([fetch(`${site.origin}/__shoot/message/nope`), fetch(`${site.origin}/__shoot/message/reply?theme=nope`)]);
  expect(example.status).toBe(500);
  expect(await example.text()).toContain('No example named "message/nope"');
  expect(await theme.text()).toContain('Unknown theme "nope"');
}, SLOW_MS);

test.concurrent('colors code, copies it, and jumps to a page with the search', async () => {
  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
    const page = await context.newPage();
    await page.goto(`${site.origin}/installation`);
    const usage = page.locator('pre', { hasText: 'export function Example' });
    await usage.locator('a-k', { hasText: 'import' }).first().waitFor();
    await page.getByRole('main').locator('div', { has: usage }).last().getByRole('button', { name: 'Copy the contents' }).click();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toStartWith("import { Message } from 'discord/message';");

    await page.keyboard.press('ControlOrMeta+k');
    await page.keyboard.type('embed');
    await page.keyboard.press('Enter');
    await page.waitForURL('**/components/embed');
    expect(await page.getByRole('combobox').count()).toBe(0);
  } finally {
    await browser.close();
  }
}, SLOW_MS);

test.concurrent('votes in a poll and picks an option with the keyboard', async () => {
  const browser = await chromium.launch();
  try {
    const poll = await browser.newPage();
    await poll.goto(`${site.origin}/shot/poll/voting`);
    await poll.getByRole('radio', { name: 'Mario Kart' }).check({ force: true });
    await poll.getByRole('button', { name: 'Vote', exact: true }).click();
    await poll.getByText('100%').waitFor();
    await poll.getByRole('button', { name: 'Remove Vote' }).click();
    expect(await poll.getByRole('button', { name: 'Vote', exact: true }).isDisabled()).toBe(true);

    const select = await browser.newPage();
    await select.goto(`${site.origin}/shot/app-select/basic`);
    const field = select.getByRole('button', { name: 'Events' }).first();
    await field.press('ArrowDown');
    await select.getByRole('option', { name: 'Events' }).press('ArrowUp');
    await select.keyboard.press('Enter');
    await select.getByRole('button', { name: 'Announcements' }).waitFor();
    expect(await select.getByRole('option').count()).toBe(0);
  } finally {
    await browser.close();
  }
}, SLOW_MS);

test.concurrent('closes a profile once its picture scrolls under the header', async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(site.origin, { waitUntil: 'networkidle' });
    const profile = page.locator('[popover]:popover-open', { hasText: 'bored#1335' });
    await page.getByRole('main').getByText('bored', { exact: true }).first().click();
    await profile.getByRole('button', { name: 'View Full Bio' }).waitFor();
    await page.evaluate(() => window.scrollBy(0, 100));
    expect(await profile.count()).toBe(1);
    await page.evaluate(() => window.scrollBy(0, 700));
    await profile.waitFor({ state: 'detached' });
  } finally {
    await browser.close();
  }
}, SLOW_MS);
