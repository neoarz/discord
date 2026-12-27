import { useEffect, useState, type ReactNode, type RefObject } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';

export interface ExpressionPickerNitroBarProps {
  /** What Nitro would give you here, such as `Unlock every emoji with Nitro`. */
  children: ReactNode;
  /** The element that scrolls, with one child for each section. */
  listRef: RefObject<HTMLElement | null>;
  /** Which of these sections need Nitro, in order. An empty list hides the bar, for a search. */
  locked: readonly (boolean | undefined)[];
  /** A button before Get Nitro, such as the wishlist button for emoji. */
  leadingAction?: ReactNode;
  /** Called by the Get Nitro button. */
  onClick?: () => void;
}

const HEADING_HEIGHT = 32;

function isOnlyLockedInView(list: HTMLElement, locked: readonly (boolean | undefined)[]): boolean {
  const { scrollTop, clientHeight } = list;
  const inView = locked.filter((_, index) => {
    const section = list.children[index];
    if (!(section instanceof HTMLElement)) return false;
    const top = section.offsetTop - list.offsetTop;
    return Math.min(top + section.offsetHeight, scrollTop + clientHeight) - Math.max(top + HEADING_HEIGHT, scrollTop) >= 20;
  });
  return inView.length > 0 && inView.every(Boolean);
}

export function ExpressionPickerNitroBar({ children, listRef, locked, leadingAction, onClick }: ExpressionPickerNitroBarProps) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => setShown(isOnlyLockedInView(list, locked));
    update();
    list.addEventListener('scroll', update, { passive: true });
    return () => list.removeEventListener('scroll', update);
  }, [listRef, locked]);

  return (
    <div
      inert={!shown}
      className={cn(
        'absolute right-4 bottom-2 left-2 z-2 flex items-center rounded-[12px] bg-dc-background-base-lower p-3 transition-[translate,opacity,visibility] duration-500 ease-[cubic-bezier(0.3,1.3,0.6,1)] motion-reduce:transition-none',
        !shown && 'invisible translate-y-[120%] opacity-0',
      )}
    >
      <p className="mr-4 ml-2 flex-1 text-[14px]/[18px] font-medium text-dc-text-strong">{children}</p>
      {leadingAction && <div className="mr-2">{leadingAction}</div>}
      <Button variant="expressive" size="sm" icon="nitro-wheel" onClick={onClick}>Get Nitro</Button>
    </div>
  );
}
