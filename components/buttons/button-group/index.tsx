import { useImperativeHandle, useLayoutEffect, useRef, useState, type ComponentProps } from 'react';
import { cn } from '#utils';

export interface ButtonGroupProps extends ComponentProps<'div'> {
  /** `vertical` puts the buttons below each other. */
  orientation?: 'horizontal' | 'vertical';
  /** Fills the width. Buttons with text share it, icon buttons keep their size. */
  fullWidth?: boolean;
  /** Lets buttons that do not fit move to a new line. If a text would still be cut off, all buttons stand below each other. */
  wrap?: boolean;
}

export function ButtonGroup({ orientation = 'horizontal', fullWidth, wrap = true, className, ref, ...props }: ButtonGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [isCutOff, setIsCutOff] = useState(false);
  const isVertical = orientation === 'vertical' || isCutOff;
  useImperativeHandle(ref, () => groupRef.current as HTMLDivElement, []);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group || !wrap || orientation === 'vertical') return;
    const check = () => {
      const texts = group.querySelectorAll('[data-discord-text-button] .truncate');
      if ([...texts].some((text) => text.scrollWidth > text.clientWidth)) setIsCutOff(true);
    };
    check();
    // A button can change its own text.
    const texts = new MutationObserver(check);
    texts.observe(group, { childList: true, subtree: true, characterData: true });
    const width = new ResizeObserver(check);
    width.observe(group);
    return () => {
      texts.disconnect();
      width.disconnect();
    };
  }, [wrap, orientation]);

  return (
    <div
      ref={groupRef}
      role="group"
      className={cn('flex min-w-0 gap-2', isVertical ? 'flex-col items-start' : wrap && 'flex-wrap', fullWidth && ['w-full *:data-discord-text-button:w-full', !isVertical && '*:data-discord-text-button:flex-1'], className)}
      {...props}
    />
  );
}
