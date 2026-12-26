import type { CSSProperties } from 'react';
import { cn } from '#utils';

export const SERVER_ICON_PATH =
  'M0 17.4545C0 11.3449 0 8.29005 1.18902 5.95647C2.23491 3.90379 3.90379 2.23491 5.95647 1.18902C8.29005 0 11.3449 0 17.4545 0H22.5455C28.6551 0 31.71 0 34.0435 1.18902C36.0962 2.23491 37.7651 3.90379 38.811 5.95647C40 8.29005 40 11.3449 40 17.4545V22.5455C40 28.6551 40 31.71 38.811 34.0435C37.7651 36.0962 36.0962 37.7651 34.0435 38.811C31.71 40 28.6551 40 22.5455 40H17.4545C11.3449 40 8.29005 40 5.95647 38.811C3.90379 37.7651 2.23491 36.0962 1.18902 34.0435C0 31.71 0 28.6551 0 22.5455V17.4545Z';

/** Font size by number of initials. In the list the first is for one initial, elsewhere for none. */
const LIST_FONT_SIZES = [18, 18, 16, 16, 14, 12, 10] as const;
const FONT_SIZES: Readonly<Record<number, readonly number[]>> = {
  16: [10, 10, 8, 6, 6, 4],
  20: [12, 12, 10, 10, 8, 6, 4],
  24: [13, 13, 11, 11, 9, 7, 5],
  30: [14, 14, 12, 12, 10, 8, 6],
  50: [18, 18, 16, 16, 14, 12, 10],
  64: [19, 19, 17, 17, 15, 13, 11],
  100: [20, 20, 18, 18, 16, 14, 12],
};

/** Discord's own rule: it keeps punctuation, so `Game Night!` gives `GN!`. */
export function serverInitials(name: string): string {
  return name.replace(/'s /g, ' ').replace(/\w+/g, (word) => word.charAt(0)).replace(/\s/g, '');
}

const LIST_SIZE = 40;

export interface ServerIconProps {
  /** The name of the server. It is only drawn, as initials, when there is no `src`. */
  name: string;
  /** The URL of the picture of the server. */
  src?: string;
  /** The width and height in pixels. 40 gives the shape of the server list, any other size a circle. */
  size?: number;
  /** Classes for the icon, such as `rounded-[9px]` for another shape than a circle. */
  className?: string;
  /** Styles for the icon. With a `mask`, the icon is no longer cut to a circle. */
  style?: CSSProperties;
}

/** The picture of a server. At 40 pixels it has the shape of the server list, at other sizes it is a circle unless `className` or a mask shapes it. */
export function ServerIcon({ name, src, size = LIST_SIZE, className, style }: ServerIconProps) {
  const isList = size === LIST_SIZE;
  const roundClass = !isList && !style?.mask && 'rounded-full';
  const shape: CSSProperties = { width: size, height: size, clipPath: isList ? `path('${SERVER_ICON_PATH}')` : undefined };
  if (src && isList) return <img className={cn('dc-picture shrink-0 object-cover', className)} style={{ ...shape, ...style }} src={src} alt=" " />;
  // A background stretches the picture, and nothing is drawn when it does not load.
  if (src) return <span className={cn('block shrink-0 bg-size-[100%_100%]', roundClass, className)} style={{ ...shape, backgroundImage: `url("${src}")`, ...style }} />;
  const initials = serverInitials(name);
  return (
    <span className={cn('flex shrink-0 items-center justify-center overflow-hidden text-dc-text', isList ? 'bg-dc-background-mod-subtle font-medium' : 'bg-dc-background-base-lower', roundClass, className)} style={{ ...shape, fontSize: initialsFontSize(initials.length, size), ...style }}>
      <span className={isList ? 'leading-[1.2] whitespace-nowrap' : 'w-full overflow-hidden text-center whitespace-nowrap'} style={{ lineHeight: isList ? undefined : `${size}px` }}>{initials}</span>
    </span>
  );
}

function initialsFontSize(length: number, size: number): number {
  const sizes = FONT_SIZES[size];
  if (sizes) return sizes[Math.min(length, sizes.length - 1)] ?? 10;
  return ((LIST_FONT_SIZES[length - 1] ?? 10) * size) / LIST_SIZE;
}
