import { Children, type ComponentProps } from 'react';
import { cn } from '#utils';
import { AppSelectError } from '#components/app-select';

export interface ActionRowProps extends ComponentProps<'div'> {
  /** A failed action, such as `This interaction failed`, under the buttons. */
  error?: string;
}

export function ActionRow({ className, children, error, ...props }: ActionRowProps) {
  if (Children.toArray(children).length === 0) return null;
  return (
    <div data-discord-app-controls className={cn('flex max-w-full min-w-0 flex-col', className)} {...props}>
      <div className="flex min-w-0 flex-wrap gap-2">{children}</div>
      {error && <AppSelectError>{error}</AppSelectError>}
    </div>
  );
}
