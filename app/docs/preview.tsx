import { useLayoutEffect, useRef } from 'react';
import { ExampleView } from '~/example-view';
import type { Example } from '~/examples';
import type { DocsTheme } from './theme';

const NARROWEST = 480;

/** Examples wrap to the width of the page, but not to less than `NARROWEST`. One that still does not fit is drawn smaller. */
export function Preview({ example, theme }: { example: Example; theme: DocsTheme }) {
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const content = contentRef.current;
    const box = content?.parentElement;
    if (!content || !box) return;
    const fit = () => {
      content.removeAttribute('style');
      const available = content.clientWidth;
      const example = content.firstElementChild?.firstElementChild;
      const neededAt = (width: number) => {
        content.style.width = `${width}px`;
        return Math.max(content.scrollWidth > width ? content.scrollWidth : 0, example instanceof HTMLElement ? example.offsetWidth : 0);
      };
      let needed = neededAt(Math.max(available, NARROWEST));
      if (needed <= available) return content.removeAttribute('style');
      // With more room, parts that had shrunk can grow again.
      needed = Math.max(needed, neededAt(needed));
      // A transform, because tooltips and menus open outside of it and keep their place. It keeps the old size on the page, which the margins take away.
      const scale = available / needed;
      content.style.width = `${needed}px`;
      content.style.transform = `scale(${scale})`;
      content.style.marginRight = `${available - needed}px`;
      content.style.marginBottom = `${content.offsetHeight * (scale - 1)}px`;
    };
    fit();
    const sizes = new ResizeObserver(fit);
    sizes.observe(box);
    sizes.observe(content);
    return () => sizes.disconnect();
  }, []);

  return (
    <div data-docs-preview="" data-discord-theme={theme} className="overflow-x-clip rounded-xl bg-dc-background-base-lower p-2 sm:p-6 font-dc leading-normal text-dc-text subpixel-antialiased">
      <div ref={contentRef} className="flex origin-top-left justify-center-safe"><ExampleView example={example} /></div>
    </div>
  );
}
