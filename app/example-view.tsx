import { Suspense } from 'react';
import { cn } from '#utils';
import { drawExample } from './examples';

const MESSAGE_PAGES: ReadonlySet<string> = new Set(['chat', 'guides', 'message', 'message-actions', 'system-message']);

/**
 * Elsewhere a message only holds the component, so it does not light up under the pointer.
 * The focus ring is for the Tab and arrow keys, because browsers also show it after a screenshot shortcut.
 */
export function ExampleView({ name }: { name: string }) {
  const [component = ''] = name.split('/');
  return (
    <div className={cn('contents [--color-dc-focus-ring:transparent] in-data-keyboard:[--color-dc-focus-ring:#00b0f4]', !MESSAGE_PAGES.has(component) && '[--dc-message-background-hover:transparent]')}>
      <Suspense>{drawExample(name)}</Suspense>
    </div>
  );
}
