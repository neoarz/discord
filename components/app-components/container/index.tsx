import { Children, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Spoiler } from '#components/spoiler';

export interface ContainerProps extends ComponentProps<'div'> {
  /** Any CSS color for the bar on the left edge. Without it there is no bar. */
  accentColor?: string;
  /** Blurs everything inside until it is clicked. */
  spoiler?: boolean;
}

export function Container({ accentColor, spoiler, className, children, ...props }: ContainerProps) {
  if (Children.toArray(children).length === 0) return null;
  const container = (
    <div
      data-discord-container
      className={cn(
        'dc-app-component relative flex max-w-[min(600px,100%)] flex-col gap-2 overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4',
        className,
      )}
      {...props}
    >
      {accentColor && <span className="absolute inset-y-0 left-0 w-1" style={{ backgroundColor: accentColor }} />}
      {children}
    </div>
  );
  return spoiler ? <Spoiler className="dc-app-component w-auto">{container}</Spoiler> : container;
}
