import { useId, type ComponentProps } from 'react';
import { cn } from '#utils';

export interface RoleCircleProps extends Omit<ComponentProps<'span'>, 'color' | 'children'> {
  /** The color of the role as any CSS color, or the two or three colors of a gradient. */
  color?: string | readonly string[];
}

export function RoleCircle({ color, className, style, ...props }: RoleCircleProps) {
  const [first, ...others] = [color ?? []].flat();
  if (!first) return null;
  const background = others.length > 0 ? `linear-gradient(to right, ${[first, ...others, first].join(', ')})` : first;
  return <span className={cn('mx-1 block size-3 shrink-0 rounded-full', className)} style={{ background, ...style }} {...props} />;
}

export interface RoleCircleOutlinedProps extends Omit<ComponentProps<'svg'>, 'color'> {
  /** The color of the role as any CSS color, or the two or three colors of a gradient. Without a color nothing is drawn. */
  color?: string | readonly string[];
  /** Draws a gray square with round corners behind the dot. */
  showBackground?: boolean;
}

export function RoleCircleOutlined({ color, showBackground = true, className, ...props }: RoleCircleOutlinedProps) {
  const id = useId();
  const colors = [color ?? []].flat();
  if (colors.length === 0) return null;
  const fill = colors.length > 1 ? `url(#${id})` : colors[0];
  return (
    <svg className={cn('inline-block size-[1.25em] shrink-0 align-text-bottom', className)} viewBox="0 0 20 20" fill="none" aria-hidden {...props}>
      <linearGradient id={id}>
        {colors.map((stop, index) => <stop key={index} offset={index / Math.max(colors.length - 1, 1)} stopColor={stop} />)}
      </linearGradient>
      {showBackground && <rect width="20" height="20" rx="4" className="fill-dc-background-mod-normal" />}
      <circle cx="10" cy="10" r="6" className="fill-dc-text-strong" />
      <circle cx="10" cy="10" r="6" fill={fill} opacity="0.4" />
      <circle cx="10" cy="10" r="5" fill={fill} />
    </svg>
  );
}
