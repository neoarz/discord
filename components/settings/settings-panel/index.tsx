import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { SettingsRowBadge } from '#components/settings-row';

export interface SettingsPanelProps {
  /** The name of the page in the title bar. */
  title: string;
  /** A mark after the title: a word such as `New`, which becomes a blue badge, or an element. */
  badge?: ReactNode;
  /** The titles of the pages above this one, from the top down. They are drawn as links before the title, with a back arrow in front. */
  path?: readonly string[];
  /** Called with a title of `path` when its link is clicked. The back arrow gives the last one. */
  onNavigate?: (title: string) => void;
  /** Called by the close button, which is always drawn. */
  onClose?: () => void;
  /** An UnsavedChangesBar. It stays at the bottom, on top of the page. */
  unsavedChanges?: ReactNode;
  /** Something that stays in view at the top while the page scrolls, such as the message preview of Accessibility. */
  preview?: ReactNode;
  /** One or more SettingsCategory. A line is drawn between them. */
  children?: ReactNode;
  /** Classes for the whole page, title bar included. */
  className?: string;
}

export type SettingsPanelPageProps = Omit<SettingsPanelProps, 'title' | 'badge' | 'children'>;

export function SettingsPanel({ title, badge, path, onNavigate, onClose, unsavedChanges, preview, children, className }: SettingsPanelProps) {
  return (
    <main className={cn('relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-dc-background-base-low font-dc', className)}>
      <SettingsPanelHeader title={title} badge={badge} path={path} onNavigate={onNavigate} onClose={onClose} />
      <div className="dc-scrollbar min-h-0 flex-1 scroll-pt-6 overflow-x-hidden overflow-y-auto [scrollbar-gutter:stable_both-edges]" data-settings-scroller={JSON.stringify([...(path ?? []), title])}>
        <div className="relative mx-auto my-16 box-content [@media(max-width:1080px)]:my-20 max-w-[696px] min-w-[300px] px-4">
          {preview && (
            <div data-settings-panel-sticky-decoration="" className="sticky top-16 z-1 mb-12 before:pointer-events-none before:absolute before:-inset-16 before:bg-dc-background-base-low before:mask-[linear-gradient(#000_calc(100%-64px),transparent_calc(100%-12px))]">
              <div className="relative">{preview}</div>
            </div>
          )}
          <div className="flex flex-col *:not-first:mt-10 *:not-first:border-t *:not-first:border-dc-border-subtle *:not-first:pt-10">{children}</div>
        </div>
      </div>
      {unsavedChanges && <div className="absolute inset-x-0 bottom-0 z-2 mx-auto box-content max-w-[696px] min-w-[300px] p-4">{unsavedChanges}</div>}
    </main>
  );
}

export function SettingsPanelHeader({ title, badge, path = [], onNavigate, onClose }: Pick<SettingsPanelProps, 'title' | 'badge' | 'path' | 'onNavigate' | 'onClose'>) {
  const parent = path.at(-1);
  return (
    <header className={cn('flex h-[49px] shrink-0 items-center justify-between border-b border-dc-border-muted bg-dc-background-base-low pr-2 font-dc', parent ? 'pl-2' : 'pl-4')}>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {parent && <Button size="sm" icon="arrow-small-left" aria-label="Back" onClick={() => onNavigate?.(parent)} />}
        <nav aria-label="Breadcrumb" className="min-w-0 overflow-hidden">
          <ol className="flex items-center gap-2 text-[16px]/[20px]">
            {path.map((page) => (
              <li key={page} className="flex min-w-0 items-center gap-2 text-dc-interactive-text">
                <button type="button" className="min-w-0 cursor-pointer truncate rounded-[4px] dc-focus-ring hover:text-dc-interactive-text-hover" onClick={() => onNavigate?.(page)}>{page}</button>
                <span aria-hidden>/</span>
              </li>
            ))}
            <li aria-current="page" className="flex shrink-0 items-center gap-2 font-medium text-dc-text"><h2>{title}</h2>{badge && <SettingsRowBadge>{badge}</SettingsRowBadge>}</li>
          </ol>
        </nav>
      </div>
      <Button size="sm" icon="x-large" aria-label="Close" onClick={onClose} />
    </header>
  );
}
