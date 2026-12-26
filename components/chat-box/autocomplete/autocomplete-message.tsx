import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';

export interface AutocompleteMessageProps extends ComponentProps<'div'> {
  /** The text, in place of the usual `No options match your search`. */
  children?: ReactNode;
}

export function AutocompleteMessage({ className, children = 'No options match your search', ...props }: AutocompleteMessageProps) {
  return <div className={cn('flex h-[200px] items-center justify-center text-center text-[14px]/[18px] font-medium whitespace-normal text-dc-primary-400 dc-light:text-[#99aab5]', className)} {...props}><p>{children}</p></div>;
}
