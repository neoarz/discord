import { createContext, use, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';

const ENTER_FROM = { top: '0 -10px', bottom: '0 10px', left: '-10px 0', right: '10px 0' } as const;
const FLIPPED = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' } as const;
const EDGE = 12;

type Side = keyof typeof ENTER_FROM;
type Align = 'start' | 'center' | 'end';

export const POPOUT_CLASS = 'rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high font-dc text-dc-text shadow-dc-high';

const CloseContext = createContext<(() => void) | undefined>(undefined);

export function usePopoutClose(): (() => void) | undefined {
  return use(CloseContext);
}

export interface PopoutProps {
  /** The button that opens it. The popout is placed beside the first element in here. */
  children: ReactNode;
  /** What it shows, or a function that gets `close` and returns it. Give its box the classes in `POPOUT_CLASS` for Discord's usual look. */
  content: ReactNode | ((close: () => void) => ReactNode);
  /** The side of the button it opens on. It takes the opposite side when there is too little room. */
  side?: Side;
  /** Which edges line up: `start` is the left or top edge of the button, `end` the right or bottom one. */
  align?: Align;
  /** The space between the button and the popout, in pixels. */
  spacing?: number;
  /** Slides in from the button, or fades in like an app overflow menu. */
  animation?: 'slide' | 'fade';
  /** Keeps it open or closed, for screenshots or while your own state says so. Without it, a click on the button opens and closes the popout. */
  open?: boolean;
  /** Called with `true` when it opens and with `false` when it closes, or when it would if `open` did not decide it. */
  onOpenChange?: (open: boolean) => void;
  /** Classes for the layer around the content. */
  className?: string;
}

export function Popout({ children, content, side = 'right', align = 'start', spacing = 8, animation = 'slide', open, onOpenChange, className }: PopoutProps) {
  const id = useId();
  const triggerRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const [isOpened, setIsOpened] = useState(false);
  const isOpen = open ?? isOpened;
  const [pinned, setPinned] = useState(Boolean(open));
  if (pinned && !isOpen) setPinned(false);

  function change(next: boolean) {
    if (next === isOpen) return;
    // The browser gives the focus back to the button.
    if (!next && !open) layerRef.current?.hidePopover();
    setIsOpened(next);
    onOpenChange?.(next);
  }

  const close = () => change(false);

  useLayoutEffect(() => {
    const box = findBox(triggerRef.current?.firstElementChild);
    if (!box) return;
    const trigger = box.matches('button, [role=button], a, input') ? box : box.querySelector('button, [role=button], a, input') ?? box;
    const expanded = trigger.getAttribute('aria-expanded');
    const controls = trigger.getAttribute('aria-controls');
    if (expanded === null) trigger.setAttribute('aria-expanded', String(isOpen));
    if (isOpen && controls === null) trigger.setAttribute('aria-controls', id);
    return () => {
      if (expanded === null) trigger.removeAttribute('aria-expanded');
      if (controls === null && trigger.getAttribute('aria-controls') === id) trigger.removeAttribute('aria-controls');
    };
  }, [children, isOpen, id]);

  useEffect(() => {
    if (!open || !onOpenChange) return;
    function outside(event: MouseEvent) {
      if (!(event.target instanceof Node) || triggerRef.current?.contains(event.target) || layerRef.current?.contains(event.target)) return;
      onOpenChange?.(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      event.preventDefault();
      onOpenChange?.(false);
    }
    document.addEventListener('click', outside, true);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('click', outside, true);
      document.removeEventListener('keydown', escape);
    };
  }, [open, onOpenChange]);

  useLayoutEffect(() => {
    const layer = layerRef.current;
    const target = findBox(triggerRef.current?.firstElementChild);
    if (!isOpen || !layer || !target) return;
    layer.showPopover();
    const update = () => {
      const { left, top, side: shownSide } = position(target.getBoundingClientRect(), layer.offsetWidth, layer.offsetHeight, side, align, spacing);
      Object.assign(layer.style, { left: `${left}px`, top: `${top}px` });
      return shownSide;
    };
    const shownSide = update();
    let isInSight = isVisible(target);
    const onScroll = () => {
      update();
      const wasInSight = isInSight;
      isInSight = isVisible(target);
      if (isInSight === wasInSight) return;
      // One that `open` keeps open comes back with its button.
      if (!isInSight) return layer.hidePopover();
      layer.showPopover();
      update();
    };
    if (animation === 'fade' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) layer.animate({ opacity: [0, 1] }, { duration: 80, easing: 'ease-out' });
    else layer.animate({ translate: [ENTER_FROM[shownSide], '0 0'] }, { duration: 200, easing: 'ease-out' });
    const size = new ResizeObserver(update);
    size.observe(layer);
    window.addEventListener('resize', update);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      size.disconnect();
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [isOpen, side, align, spacing, animation]);

  return (
    <>
      <span ref={triggerRef} className="contents" onClick={() => change(!isOpen)}>{children}</span>
      {isOpen && (
        <div
          ref={layerRef}
          id={id}
          data-discord-pinned={pinned || undefined}
          popover={open ? 'manual' : 'auto'}
          onToggle={({ newState }) => newState === 'closed' && close()}
          className={cn('fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0 text-left', className)}
        >
          {/* oxlint-disable-next-line react/refs -- `close` reads its ref when it is called, not here */}
          <CloseContext value={close}>{typeof content === 'function' ? content(close) : content}</CloseContext>
        </div>
      )}
    </>
  );
}

/** Skips wrappers without a box of their own, such as the one of a Tooltip. */
function findBox(element: Element | null | undefined): Element | null | undefined {
  return element && getComputedStyle(element).display === 'contents' ? findBox(element.firstElementChild) : element;
}

/** False once it is scrolled away or under something else, such as the header of a page. */
function isVisible(target: Element): boolean {
  const { left, right, top, bottom, width, height } = target.getBoundingClientRect();
  const [x, y] = [left + width / 2, top + height / 2];
  const points = [[x, y], [x, top + 2], [x, bottom - 2], [left + 2, y], [right - 2, y]] as const;
  return points.some(([pointX, pointY]) => {
    // Popouts and tooltips over it do not count.
    const shown = document.elementsFromPoint(pointX, pointY).find((element) => element.closest('[popover]')?.contains(target) !== false);
    return shown !== undefined && target.contains(shown);
  });
}

function position(target: DOMRect, width: number, height: number, preferred: Side, align: Align, spacing: number): { left: number; top: number; side: Side } {
  const room = { top: target.top, bottom: window.innerHeight - target.bottom, left: target.left, right: window.innerWidth - target.right };
  const isVertical = preferred === 'top' || preferred === 'bottom';
  const needed = (isVertical ? height : width) + spacing;
  const opposite = FLIPPED[preferred];
  const side = room[preferred] < needed && room[opposite] > room[preferred] ? opposite : preferred;
  // Discord overlaps the trigger when neither side can hold the panel.
  const overlap = room[side] < needed;
  const along = isVertical
    ? { start: target.left, center: target.left + (target.width - width) / 2, end: target.right - width }[align]
    : { start: target.top, center: target.top + (target.height - height) / 2, end: target.bottom - height }[align];
  if (isVertical) {
    const left = Math.max(EDGE, Math.min(along, window.innerWidth - width - EDGE));
    const top = side === 'top' ? target.top - spacing - height : target.bottom + spacing;
    return { side, left, top: overlap ? (side === 'top' ? 0 : window.innerHeight - height) : top };
  }
  const limit = window.innerHeight - height - EDGE;
  const top = along < 0 ? 0 : along > limit ? Math.max(EDGE, limit) : along;
  const left = side === 'left' ? target.left - spacing - width : target.right + spacing;
  return { side, left: overlap ? (side === 'left' ? EDGE : window.innerWidth - width - EDGE) : left, top };
}
