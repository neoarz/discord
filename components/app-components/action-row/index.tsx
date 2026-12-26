import type { ComponentProps } from 'react';
import { cn } from '#utils';

export function ActionRow({ className, ...props }: ComponentProps<'div'>) {
  return <div data-discord-app-controls className={cn('flex flex-wrap gap-2', className)} {...props} />;
}
