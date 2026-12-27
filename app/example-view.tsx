import { Suspense } from 'react';
import { cn } from '#utils';
import { drawExample, messageBackgroundClass } from './examples';

/**
 * Elsewhere a message only holds the component, so it does not light up under the pointer.
 * The focus ring is for the Tab and arrow keys, because browsers also show it after a screenshot shortcut.
 */
export function ExampleView({ name }: { name: string }) {
  return (
    <div className={cn('contents [--color-dc-focus-ring:transparent] in-data-keyboard:[--color-dc-focus-ring:#00b0f4]', messageBackgroundClass(name))}>
      <Suspense>{drawExample(name)}</Suspense>
    </div>
  );
}
