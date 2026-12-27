import { createRequire } from 'node:module';
import type { AnimationConfigWithData, AnimationItem } from 'lottie-web';
import { chromium, type Page } from 'playwright';

declare const lottie: { loadAnimation: (config: AnimationConfigWithData<'svg'>) => AnimationItem };
declare const animation: AnimationItem;

export interface LottieArtist {
  toSvg: (animationData: unknown, time?: number) => Promise<string>;
  toPng: (animationData: unknown, time: number, size: number) => Promise<Buffer>;
  toFrames: (animationData: unknown, size: number, fps: number) => Promise<readonly Buffer[]>;
  close: () => Promise<void>;
}

export async function openLottie(): Promise<LottieArtist> {
  const browser = await chromium.launch();

  async function draw<Result>(animationData: unknown, time: number, size: number, take: (page: Page) => Promise<Result>): Promise<Result> {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    try {
      await page.addScriptTag({ path: createRequire(import.meta.url).resolve('lottie-web/build/player/lottie_svg.min.js') });
      await page.addStyleTag({ content: 'body { margin: 0 } svg { display: block }' });
      await page.evaluate(([data, share]) => {
        const animation = lottie.loadAnimation({ container: document.body, renderer: 'svg', autoplay: false, animationData: data });
        animation.goToAndStop(Math.floor(animation.totalFrames * share), true);
        Object.assign(window, { animation });
      }, [animationData, time] as const);
      return await take(page);
    } finally {
      await page.close();
    }
  }

  return {
    toSvg: (animationData, time = 0) => draw(animationData, time, 500, (page) => page.locator('svg').evaluate((svg) => new XMLSerializer().serializeToString(svg))),
    toPng: (animationData, time, size) => draw(animationData, time, size, (page) => page.screenshot({ omitBackground: true })),
    toFrames: (animationData, size, fps) => draw(animationData, 0, size, async (page) => {
      const seconds = await page.evaluate(() => animation.getDuration(false));
      const frames: Buffer[] = [];
      for (let frame = 0; frame < Math.round(seconds * fps); frame++) {
        await page.evaluate((time) => animation.goToAndStop(time, false), (frame / fps) * 1000);
        frames.push(await page.screenshot({ omitBackground: true }));
      }
      return frames;
    }),
    close: () => browser.close(),
  };
}
