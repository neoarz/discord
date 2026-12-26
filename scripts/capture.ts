import { chromium } from 'playwright';

const THEMES = ['light', 'ash', 'dark', 'onyx'] as const;
type Theme = (typeof THEMES)[number];

export function parseTheme(value: string): Theme {
  const theme = THEMES.find((name) => name === value);
  if (!theme) throw new Error(`Unknown theme "${value}". Use one of: ${THEMES.join(', ')}`);
  return theme;
}

const STILL_MS = 300;
const HIGHLIGHT_TIMEOUT_MS = 10_000;

interface CaptureOptions {
  origin: string;
  example: string;
  theme: Theme;
  scale: number;
}

export async function capture({ origin, example, theme, scale }: CaptureOptions): Promise<Buffer> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ deviceScaleFactor: scale, viewport: { width: 1600, height: 1000 } });
    await page.goto(new URL(`/shot/${example}?theme=${theme}`, origin).href, { waitUntil: 'networkidle' });
    const frame = page.locator('[data-discord-frame]').first();
    await page.locator('[data-discord-frame], [data-discord-missing]').first().waitFor();
    if ((await frame.count()) === 0) throw new Error(`No example named "${example}"`);
    await page.waitForFunction(() => !document.querySelector('[data-discord-pending]'), undefined, { timeout: HIGHLIGHT_TIMEOUT_MS }).catch(() => {
      throw new Error('The example was still loading its code colors or a picture after 10 seconds. Run: bun run assets');
    });
    if ((await page.locator('[data-discord-failed]').count()) > 0) throw new Error('The code highlighter did not load. Run: bun run assets');
    const missing = await page.evaluate(async () => {
      await document.fonts.ready;
      const images = [...document.images].filter((image) => image.complete && image.naturalWidth === 0 && getComputedStyle(image).visibility !== 'hidden').map((image) => image.src);
      const fonts = [...document.fonts].filter((font) => font.status === 'error').map((font) => `${font.family} ${font.weight}`);
      return [...images, ...fonts];
    });
    if (missing.length > 0) throw new Error(`Failed to load: ${missing.join(', ')}. For fonts, run: bun run assets`);
    // A fixed moment of every animation, so the same example always gives the same image.
    await page.evaluate((time) => {
      for (const animation of document.getAnimations()) {
        if (animation.effect?.getComputedTiming().iterations !== Infinity) animation.finish();
        else {
          animation.pause();
          animation.currentTime = time;
        }
      }
    }, STILL_MS);
    return await frame.screenshot();
  } finally {
    await browser.close();
  }
}
