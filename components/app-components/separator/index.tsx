import { cn } from '#utils';

export interface SeparatorProps {
  /** `lg` adds 8 pixels above and below. */
  spacing?: 'sm' | 'lg';
  /** Draws the line. Set it to false to keep only the space. */
  divider?: boolean;
  /** Classes for the line. */
  className?: string;
}

export function Separator({ spacing = 'sm', divider = true, className }: SeparatorProps) {
  return <hr className={cn('dc-app-component w-full border-0', divider && 'border-b border-dc-background-mod-strong', spacing === 'lg' && 'my-2', className)} />;
}
