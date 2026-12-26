import { Suspense } from 'react';
import { cn } from '#utils';
import type { Example } from './examples';

const MESSAGE_PAGES: ReadonlySet<string> = new Set(['chat', 'guides', 'message', 'message-actions', 'system-message']);

/**
 * Elsewhere a message only holds the component, so it does not light up under the pointer.
 * The focus ring is for the Tab and arrow keys, because browsers also show it after a screenshot shortcut.
 */
export function ExampleView({ example: { component, Example } }: { example: Example }) {
  return (
    <div className={cn('contents [--color-dc-focus-ring:transparent] in-data-keyboard:[--color-dc-focus-ring:#00b0f4]', !MESSAGE_PAGES.has(component) && '[--dc-message-background-hover:transparent]')}>
      <Suspense><Example /></Suspense>
    </div>
  );
}
