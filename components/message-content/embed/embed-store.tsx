import type { ReactNode } from 'react';
import { Button } from '#components/button';
import { Icon } from '#components/icon';

export interface EmbedStoreProps {
  /** The name of the app, in the small line at the top. */
  appName: string;
  /** The round picture of the app. */
  iconUrl?: string;
  /** The bold line, such as `bored Store` or the name of the item. */
  title: string;
  /** The line under it, such as `2 Subscriptions, 1 Item`. */
  description?: ReactNode;
  /** The Buttons at the right, such as Open Store. */
  children?: ReactNode;
  /** Called by the link button at the top, and by the picture. */
  onAction?: (action: 'copy-link' | 'open') => void;
}

export function EmbedStore({ appName, iconUrl, title, description, children, onAction }: EmbedStoreProps) {
  return (
    <div className="w-full max-w-[min(601px,100%)] overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 text-dc-text">
      <div className="flex items-center justify-between pb-2">
        <span className="flex items-center gap-1 text-[14px]/[18px] font-medium text-dc-text-muted"><Icon name="shop" size={12} className="text-dc-icon" />{appName}</span>
        <Button size="sm" icon="link" label="Copy Link" onClick={() => onAction?.('copy-link')} />
      </div>
      <div className="flex flex-wrap gap-4">
        <div className="flex shrink-10 grow-10 basis-[min-content] gap-4">
          {iconUrl && <button type="button" aria-label={appName} className="dc-focus-ring size-11 shrink-0 cursor-pointer rounded-full" onClick={() => onAction?.('open')}><img className="size-11 rounded-full object-cover" src={iconUrl} alt="" /></button>}
          <div className="flex min-w-0 flex-col justify-evenly text-[14px]/[18px]">
            <div className="font-semibold">{title}</div>
            {description && <div className="line-clamp-1 font-medium text-dc-text-muted">{description}</div>}
          </div>
        </div>
        {children && <div className="flex items-center gap-2">{children}</div>}
      </div>
    </div>
  );
}
