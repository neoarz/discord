import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { TextDisplay } from '#components/text-display';

export interface SectionProps {
  /** The text, in Discord Markdown. Give a list to draw several texts below each other. */
  children: string | readonly string[];
  /** A Button or a Thumbnail, on the right. */
  accessory?: ReactNode;
  /** A Thumbnail on the left. */
  leading?: ReactNode;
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

export function Section({ children, accessory, leading, className }: SectionProps) {
  const textRef = useRef<HTMLDivElement>(null);
  const accessoryRef = useRef<HTMLDivElement>(null);
  const [isPicture, setIsPicture] = useState(false);
  const [isShort, setIsShort] = useState(false);
  const [width, setWidth] = useState<number>();

  useLayoutEffect(() => {
    const text = textRef.current;
    const button = accessoryRef.current;
    if (!text || !button) {
      setWidth(undefined);
      return;
    }
    setIsPicture(button.querySelector('[data-discord-thumbnail]') !== null);
    const observer = new ResizeObserver(() => {
      setIsShort(text.offsetHeight <= button.offsetHeight);
      setWidth(textWidth(text) + SPACING + drawnWidth(button));
    });
    observer.observe(text);
    observer.observe(button);
    return () => observer.disconnect();
  }, [accessory]);

  const isRow = isShort && !isPicture;
  const content = (
    <div className={isRow ? 'flex flex-row-reverse items-center gap-3' : 'flow-root'}>
      {accessory && <div ref={accessoryRef} data-discord-app-controls className={cn('min-w-0', !isRow && ['float-right ml-3', !isShort && 'mb-1'])}>{accessory}</div>}
      <div ref={textRef} className={cn(isRow && 'min-w-0 flex-1')}>
        {[children].flat().map((text, index) => (
          <Fragment key={index}>
            {index > 0 && <div className="h-1" />}
            <TextDisplay>{text}</TextDisplay>
          </Fragment>
        ))}
      </div>
    </div>
  );
  return (
    <div data-discord-section className={cn('max-w-[600px]', leading && 'flex gap-3', className)}>
      {leading}
      <div className={cn('min-w-0', leading && 'flex-1')}>
        <div className="max-w-full" style={{ width }} />
        {content}
      </div>
    </div>
  );
}
