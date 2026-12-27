import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { AppSelectError } from '#components/app-select';
import { TextDisplay } from '#components/text-display';

export interface SectionProps {
  /** The text, in Discord Markdown. Give a list to draw several texts below each other. */
  children: string | readonly string[];
  /** A Button or a Thumbnail, on the right. */
  accessory?: ReactNode;
  /** A Thumbnail on the left. */
  leading?: ReactNode;
  /** Allows emoji inside link labels for a webhook. */
  webhook?: boolean;
  /** A failed interaction, below the section. */
  error?: string;
  /** Classes for the outer box. */
  className?: string;
}

const SPACING = 12;

/** Unlike `getBoundingClientRect`, it stays the same when a parent is scaled. */
function drawnWidth(element: HTMLElement): number {
  return Math.ceil(Number.parseFloat(getComputedStyle(element).width));
}

/** The width of a text that never wraps. A float beside it is not part of what CSS measures. */
function textWidth(text: HTMLElement): number {
  const { flex, width } = text.style;
  Object.assign(text.style, { flex: 'none', width: 'max-content' });
  const widest = drawnWidth(text);
  Object.assign(text.style, { flex, width });
  return widest;
}

export function Section({ children, accessory, leading, webhook, error, className }: SectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const accessoryRef = useRef<HTMLDivElement>(null);
  const [limited, setLimited] = useState(false);
  const [isPicture, setIsPicture] = useState(false);
  const [isShort, setIsShort] = useState(false);
  const [width, setWidth] = useState<number>();

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const button = accessoryRef.current;
    if (!section || !text || !button) return;
    const root = section.closest('[data-discord-app-components]')?.parentElement ?? section.parentElement;
    if (!root) return;
    setIsPicture(button.querySelector('[data-discord-thumbnail]') !== null);
    const measure = () => {
      const style = getComputedStyle(root);
      const available = root.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const container = section.closest<HTMLElement>('[data-discord-container]');
      const edges = container ? 34 : 0;
      setLimited(section.offsetWidth + edges >= Math.round(available));
      setIsShort(text.offsetHeight <= button.offsetHeight);
      // Keep the intrinsic width even after the button has been capped.
      button.style.maxWidth = 'none';
      const natural = drawnWidth(button);
      button.style.maxWidth = '';
      setWidth(textWidth(text) + SPACING + natural);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(section);
    observer.observe(text);
    observer.observe(button);
    document.fonts.addEventListener('loadingdone', measure);
    return () => {
      observer.disconnect();
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, [accessory, children]);

  const isRow = isShort && !isPicture;
  const content = (
    <div className={isRow ? 'flex flex-row-reverse items-center gap-3' : 'flow-root'}>
      {accessory && <div ref={accessoryRef} data-discord-app-controls className={cn('flex min-w-0 items-start', limited && 'max-w-[calc(50%-12px)]', !isRow && ['float-right ml-3', !isShort && 'mb-1'])}>{accessory}</div>}
      <div ref={textRef} className={cn(isRow && 'min-w-0 flex-1')}>
        {[children].flat().map((text, index) => (
          <Fragment key={index}>
            {index > 0 && <div className="h-1" />}
            <TextDisplay webhook={webhook}>{text}</TextDisplay>
          </Fragment>
        ))}
      </div>
    </div>
  );
  return (
    <div ref={sectionRef} data-discord-section className={cn('dc-app-component min-w-0 max-w-[min(600px,100%)]', leading && 'flex gap-3', className)}>
      {leading}
      <div className={cn('flex min-w-0 flex-col', leading && 'flex-1')}>
        <div className="max-w-full" style={{ width: accessory ? width : undefined }} />
        {content}
        {error && <AppSelectError className="mt-2 mb-0">{error}</AppSelectError>}
      </div>
    </div>
  );
}
