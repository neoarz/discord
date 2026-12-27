import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { KeyCombo } from '#components/key-combo';

const SIDES = {
  top: { origin: 'origin-bottom', caret: 'top-full left-[calc(50%+var(--dc-caret,0px))] -translate-x-1/2' },
  bottom: { origin: 'origin-top', caret: 'bottom-full left-[calc(50%+var(--dc-caret,0px))] -translate-x-1/2 rotate-180' },
  left: { origin: 'origin-right', caret: 'left-full top-[calc(50%+var(--dc-caret,0px))] -ml-[3px] -translate-y-1/2 -rotate-90' },
  right: { origin: 'origin-left', caret: 'right-full top-[calc(50%+var(--dc-caret,0px))] -mr-[3px] -translate-y-1/2 rotate-90' },
} as const;

const CARET_PATH = 'M10.3426 7.0715C9.14163 8.57272 6.85837 8.57272 5.65739 7.0715L0 0L16 0L10.3426 7.0715Z';

export type TooltipSide = keyof typeof SIDES;

export interface TooltipBubbleProps {
  /** The text, or a `TooltipContent`. */
  children: ReactNode;
  /** The side of the element the bubble is on. The arrow points the other way. */
  side?: TooltipSide;
  /** Keys drawn under the text, such as `mod+shift+m`. See [KeyCombo](/components/key-combo). */
  shortcut?: string;
  /** The older look with a small arrow, which Discord still uses for names that are cut off. */
  compact?: boolean;
  /** Classes for the bubble. */
  className?: string;
  /** Styles for the bubble. */
  style?: CSSProperties;
}

export interface TooltipContentProps {
  /** A line above the text, which then gets quieter. */
  title?: string;
  /** The URL of a picture before the text. */
  image?: string;
  /** The width of the picture in pixels. */
  imageSize?: 16 | 20 | 24 | 32 | 48 | 80;
  /** `lg` can be 372 pixels wide in place of 272, and has more space around it. */
  size?: 'md' | 'lg';
  /** The text under the title. */
  children: ReactNode;
}

export function TooltipContent({ title, image, imageSize = 48, size = 'md', children }: TooltipContentProps) {
  return (
    <span data-discord-tooltip-content={size} className={cn('flex items-center', size === 'lg' ? 'gap-4' : 'gap-2', image && 'text-left')}>
      {image && <span className="flex shrink-0 justify-center" style={{ width: imageSize }}><img className="h-auto max-w-full" src={image} alt="" /></span>}
      <span className="min-w-0 flex-1">
        {title && <span className="block">{title}</span>}
        <span className={cn('block font-normal', title && 'text-dc-text-subtle')}>{children}</span>
      </span>
    </span>
  );
}

export function TooltipBubble({ children, side = 'top', shortcut, compact, className, style }: TooltipBubbleProps) {
  const { origin, caret } = SIDES[side];
  const caretId = useId();
  return (
    <span
      role="tooltip"
      className={cn(
        'relative block w-max max-w-[200px] rounded-[8px] bg-dc-background-surface-high px-3 py-2 text-center font-dc text-[14px]/[1.2857142857142858] font-medium whitespace-normal text-dc-text shadow-[inset_0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)]',
        'has-data-discord-tooltip-content:max-w-[272px] has-data-[discord-tooltip-content=lg]:max-w-[372px] has-data-[discord-tooltip-content=lg]:p-4',
        compact && 'max-w-[190px] border border-dc-border-subtle p-0 text-left text-[14px]/[16px] wrap-break-word shadow-dc-high',
        origin,
        className,
      )}
      style={style}
    >
      <span className={cn('block overflow-hidden', compact && 'px-3 py-2')}>{children}</span>
      {shortcut && <KeyCombo shortcut={shortcut} className="mt-1 justify-center" />}
      {compact ? (
        <svg className={cn('absolute', caret, side === 'left' && '-ml-[2.5px]', side === 'right' && '-mr-[2.5px]')} width="10" height="5" viewBox="0 0 10 5" fill="none" aria-hidden>
          <path className="fill-dc-background-surface-high stroke-dc-border-subtle" d="M0 0L5 5L10 0" />
        </svg>
      ) : (
        <svg className={cn('absolute', caret)} width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
          <g transform="translate(0 -1)">
            <clipPath id={caretId}><path d={CARET_PATH} /></clipPath>
            <path className="fill-dc-background-surface-high" d={CARET_PATH} />
            <path className="stroke-dc-border-subtle" clipPath={`url(#${caretId})`} d="M9.93457 6.84546C8.93433 8.06766 7.06567 8.06766 6.06543 6.84546L0.0546875 -0.500244L15.9453 -0.500244L9.93457 6.84546Z" />
          </g>
        </svg>
      )}
    </span>
  );
}

export interface TooltipProps extends Pick<TooltipBubbleProps, 'compact'> {
  /** What the bubble says. An empty string shows no tooltip. */
  label: ReactNode;
  /** Leave a decorative label out of the trigger's accessible description. */
  ariaHidden?: boolean;
  /** The element it belongs to. Use exactly one. */
  children: ReactNode;
  /** The side it opens on. It takes the opposite side when it does not fit. */
  side?: TooltipSide;
  /** Keys drawn under the label, such as `mod+shift+m`. See [KeyCombo](/components/key-combo). */
  shortcut?: string;
  /** Keeps it open, for screenshots. */
  open?: boolean;
  /** How long to wait before it opens, in milliseconds. */
  delay?: number;
  /** A larger bubble without an arrow. It stays open while the pointer is over it, as for reactions. */
  rich?: boolean;
  /** Only opens when the text of the child is cut off. It also turns on `compact`, unless you set that yourself. */
  whenTruncated?: boolean;
  /** Classes for the bubble. */
  className?: string;
}

const SPACING = 11;
const CLOSE_SPACING = 8;
const EDGE = 8;
const RICH_HIDE_DELAY_MS = 200;
const EXIT_MS = 100;
const FLIPPED = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;

interface Position {
  readonly side: TooltipSide;
  readonly left: number;
  readonly top: number;
  readonly caret: number;
}

function clampCaret(offset: number, length: number): number {
  const most = Math.max(0, length / 2 - 8);
  return Math.max(-most, Math.min(offset, most));
}

function clamp(start: number, room: number): number {
  return Math.max(EDGE, Math.min(start, room - EDGE));
}

function place(target: DOMRect, width: number, height: number, side: TooltipSide, spacing: number): Position {
  const isVertical = side === 'top' || side === 'bottom';
  const centerX = target.left + target.width / 2;
  const top = {
    top: target.top - spacing - height,
    bottom: target.bottom + spacing,
    left: target.top + (target.height - height) / 2,
    right: target.top + (target.height - height) / 2,
  }[side];
  const left = { top: centerX - width / 2, bottom: centerX - width / 2, left: target.left - spacing - width, right: target.right + spacing }[side];
  if (isVertical) {
    const inside = clamp(left, window.innerWidth - width);
    return { side, top, left: inside, caret: clampCaret(left - inside, width) };
  }
  const inside = clamp(top, window.innerHeight - height);
  return { side, top: inside, left, caret: clampCaret(top - inside, height) };
}

function fits({ side, left, top }: Position, width: number, height: number): boolean {
  if (side === 'top') return top >= EDGE;
  if (side === 'bottom') return top + height <= window.innerHeight - EDGE;
  return left >= EDGE && left + width <= window.innerWidth - EDGE;
}

export function Tooltip({ label, children, ariaHidden, side = 'top', shortcut, open, delay = 0, rich, whenTruncated, compact = whenTruncated, className }: TooltipProps) {
  const id = useId();
  const trigger = useRef<HTMLSpanElement>(null);
  const describe = !ariaHidden && label != null && label !== '' && label !== false;
  useLayoutEffect(() => {
    const target = trigger.current?.firstElementChild;
    if (!target || !describe || target.getAttribute('aria-hidden') === 'true') return;
    if (!shortcut && typeof label === 'string' && (target.getAttribute('aria-label') ?? target.textContent) === label) return;
    const original = target.getAttribute('aria-describedby');
    target.setAttribute('aria-describedby', original ? `${original} ${id}` : id);
    return () => {
      const rest = target.getAttribute('aria-describedby')?.split(' ').filter((part) => part !== id).join(' ');
      if (rest) target.setAttribute('aria-describedby', rest);
      else target.removeAttribute('aria-describedby');
    };
  }, [children, describe, id, label, shortcut]);

  const [isHovered, setIsHovered] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const isVisible = open || isHovered;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function show(wrapper: Element) {
    const child = wrapper.firstElementChild;
    if (whenTruncated && child && child.scrollWidth <= child.clientWidth) return;
    clearTimeout(timer.current);
    if (delay === 0) setIsHovered(true);
    else timer.current = setTimeout(() => setIsHovered(true), delay);
  }

  function hide() {
    clearTimeout(timer.current);
    setIsHovered(false);
  }

  function leave() {
    clearTimeout(timer.current);
    if (rich) timer.current = setTimeout(hide, RICH_HIDE_DELAY_MS);
    else hide();
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!isHovered || rich) return;
    return () => setIsLeaving(true);
  }, [isHovered, rich]);

  useEffect(() => {
    if (!isLeaving) return;
    const exit = setTimeout(() => setIsLeaving(false), EXIT_MS);
    return () => clearTimeout(exit);
  }, [isLeaving]);

  useEffect(() => {
    if (!isHovered) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setIsHovered(false);
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isHovered]);

  return (
    <span
      ref={trigger}
      className="contents"
      onMouseEnter={({ currentTarget }) => show(currentTarget)}
      onMouseLeave={leave}
      onFocus={({ target, currentTarget }: FocusEvent) => target.matches(':focus-visible') && show(currentTarget)}
      onBlur={hide}
      onClick={hide}
      onContextMenu={hide}
    >
      {children}
      {label != null && label !== '' && (isVisible || isLeaving) && (
        <Floating side={side} rich={rich} compact={compact} shortcut={shortcut} leaving={!isVisible} className={className} setIsHovered={setIsHovered}>{label}</Floating>
      )}
      {describe && <span hidden id={id}>{label}{shortcut && <KeyCombo shortcut={shortcut} />}</span>}
    </span>
  );
}

interface FloatingProps {
  children: ReactNode;
  side: TooltipSide;
  rich: boolean | undefined;
  compact: boolean | undefined;
  shortcut: string | undefined;
  leaving: boolean;
  className: string | undefined;
  setIsHovered: (isHovered: boolean) => void;
}

function Floating({ children, side, rich, compact, shortcut, leaving, className, setIsHovered }: FloatingProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [position, setPosition] = useState<Position>();

  useLayoutEffect(() => {
    const layer = ref.current;
    const target = layer?.previousElementSibling;
    if (!layer || !target) return;
    // The top layer keeps the theme and is never clipped by a scroller.
    layer.showPopover();
    const update = () => {
      const { offsetWidth: width, offsetHeight: height } = layer;
      const rect = target.getBoundingClientRect();
      const spacing = rich || compact ? CLOSE_SPACING : SPACING;
      const preferred = place(rect, width, height, side, spacing);
      setPosition(fits(preferred, width, height) ? preferred : place(rect, width, height, FLIPPED[side], spacing));
    };
    update();
    const size = new ResizeObserver(update);
    size.observe(layer);
    size.observe(target);
    const visibility = new IntersectionObserver(([entry]) => entry && !entry.isIntersecting && setIsHovered(false));
    visibility.observe(target);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      size.disconnect();
      visibility.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [side, rich, compact, setIsHovered]);

  const caretStyle: CSSProperties & { '--dc-caret': string } = { '--dc-caret': `${position?.caret ?? 0}px` };
  return (
    <span
      ref={ref}
      popover="manual"
      className={cn('pointer-events-none fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0', rich && 'pointer-events-auto')}
      style={{ left: position?.left, top: position?.top }}
    >
      <TooltipBubble
        side={position?.side ?? side}
        shortcut={shortcut}
        compact={compact}
        className={cn(rich ? ['transition-[translate] duration-200 ease-out', position?.side === 'bottom' ? 'starting:translate-y-2.5' : 'starting:-translate-y-2.5'] : 'transition-[opacity,scale] duration-100 ease-out starting:scale-95 starting:opacity-0 motion-reduce:scale-100 motion-reduce:starting:scale-100', leaving && 'scale-95 opacity-0', rich && 'max-w-[288px] rounded-[4px] p-4 text-left font-normal wrap-anywhere shadow-[var(--dc-shadow-border),var(--dc-shadow-high)] [&>svg]:hidden', className)}
        style={caretStyle}
      >
        {children}
      </TooltipBubble>
    </span>
  );
}
