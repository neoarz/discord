import { cloneElement, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';
import { ContextMenu } from '#components/context-menu';

const GAP = 12;
const EDGE = 48;
const FIRST_ITEM = 9;
/** Time to move the pointer over to the submenu. */
const CLOSE_DELAY_MS = 100;

interface ContextMenuSubmenuProps {
  /** The item that opens it. */
  trigger: ReactElement<{ 'aria-expanded'?: boolean; 'data-discord-hovered'?: boolean }>;
  /** Keeps it open. */
  open?: boolean;
  /** The items. */
  children: ReactNode;
}

export function ContextMenuSubmenu({ trigger, open, children }: ContextMenuSubmenuProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [openedBy, setOpenedBy] = useState<'pointer' | 'keyboard'>();
  const isOpen = open || openedBy !== undefined;

  useEffect(() => () => clearTimeout(timer.current), []);

  useLayoutEffect(() => {
    const layer = layerRef.current;
    const item = triggerRef.current?.firstElementChild;
    if (!isOpen || !layer || !item) return;
    // The top layer is not clipped by the menu, which scrolls.
    layer.showPopover();
    const place = () => {
      const { left, right, top } = item.getBoundingClientRect();
      const fitsRight = right + layer.offsetWidth <= window.innerWidth || left < layer.offsetWidth;
      const lowest = Math.max(8, window.innerHeight - layer.offsetHeight - EDGE);
      Object.assign(layer.style, { left: `${fitsRight ? right : left - layer.offsetWidth}px`, top: `${Math.min(top - FIRST_ITEM, lowest)}px` });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [isOpen]);

  useEffect(() => {
    if (openedBy === 'keyboard') layerRef.current?.querySelector<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])')?.focus();
  }, [openedBy]);

  function show(by: 'pointer' | 'keyboard') {
    clearTimeout(timer.current);
    setOpenedBy(by);
  }

  function openWithKey(event: KeyboardEvent) {
    if (event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    show('keyboard');
  }

  function returnWithKey(event: KeyboardEvent) {
    event.stopPropagation();
    if (event.key !== 'ArrowLeft' || event.target instanceof HTMLInputElement) return;
    event.preventDefault();
    setOpenedBy(undefined);
    triggerRef.current?.querySelector<HTMLElement>('[role^="menuitem"]')?.focus();
  }

  return (
    <div
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setOpenedBy(undefined);
      }}
      onMouseEnter={() => show('pointer')}
      onMouseLeave={() => {
        timer.current = setTimeout(() => setOpenedBy(undefined), CLOSE_DELAY_MS);
      }}
    >
      {/* A keyboard click has no pointer position. */}
      <div ref={triggerRef} onKeyDown={openWithKey} onClick={({ detail }) => show(detail === 0 ? 'keyboard' : 'pointer')}>
        {cloneElement(trigger, { 'aria-expanded': isOpen, 'data-discord-hovered': isOpen || trigger.props['data-discord-hovered'] })}
      </div>
      {isOpen && (
        <div ref={layerRef} popover="manual" onKeyDown={returnWithKey} className="fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0" style={{ paddingInline: GAP }}>
          <ContextMenu className="max-h-[360px]">{children}</ContextMenu>
        </div>
      )}
    </div>
  );
}
