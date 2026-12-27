import { useId, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { SettingsRowBadge, SettingsRowText } from '#components/settings-row';
import { TabBar, type TabBarProps } from '#components/tab-bar';

const WIDTHS = {
  default: 'max-w-[740px] px-10 pt-15 pb-20',
  wide: 'max-w-[740px] pt-15 pr-2.5 pb-20 pl-10',
  minimal: 'max-w-[740px] pr-10',
  fluid: '',
} as const;

export interface SettingsViewProps extends Omit<ComponentProps<'div'>, 'title' | 'onSelect'> {
  /** Your own content for the left column. It replaces `title` and `tabs`. */
  sidebar?: ReactNode;
  /** The name of the server or channel, above the list of pages. */
  title?: ReactNode;
  /** The list of pages under the title, with headers and separators between them. */
  tabs?: TabBarProps['tabs'];
  /** The `value` of the open page. Without it, the list opens at the first page and follows the clicks itself. */
  selected?: string;
  /** Called with the `value` of the page that was clicked. */
  onSelect?: (value: string) => void;
  /** The space around the page. All but `fluid` limit its width to 740 pixels. */
  size?: keyof typeof WIDTHS;
  /** An UnsavedChangesBar. It stays at the bottom, on top of the page. */
  unsavedChanges?: ReactNode;
  /** Called by the round close button on the right, which is always drawn. */
  onClose?: () => void;
  /** The open page, usually a SettingsViewHeader with fields under it. */
  children?: ReactNode;
}

export function SettingsView({ sidebar, title, tabs = [], selected, onSelect, size = 'default', unsavedChanges, onClose, className, children, ...props }: SettingsViewProps) {
  const scroller = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (scroller.current) scroller.current.scrollTop = 0;
  }, [selected]);

  return (
    <div className={cn('@container/settings-view flex size-full overflow-hidden bg-dc-background-base-lowest font-dc text-dc-text', className)} {...props}>
      <div className="dc-scrollbar-thin dc-scrollbar-fade flex min-w-68 flex-[1_0_264px] items-start [scrollbar-gutter:stable] @max-[780px]/settings-view:min-w-0 @max-[780px]/settings-view:flex-[1_1_30%] justify-end overflow-x-hidden overflow-y-auto">
        <div className="box-border w-[264px] max-w-full py-15 pr-1.5 pl-5">
          {sidebar ?? (
            <nav>
              <div className="truncate p-2 text-[14px]/[18px] font-medium text-dc-text-muted">{title}</div>
              <TabBar aria-label="Settings" orientation="vertical" tabs={tabs} value={selected} onSelect={(value) => {
                if (selected === undefined && scroller.current) scroller.current.scrollTop = 0;
                onSelect?.(value);
              }} />
            </nav>
          )}
        </div>
      </div>
      <div className="relative flex min-w-0 flex-[1_1_800px] @max-[780px]/settings-view:flex-[1_1_70%] bg-dc-background-base-low">
        <div ref={scroller} className="dc-scrollbar flex h-full min-w-0 flex-1 items-start overflow-x-hidden overflow-y-scroll">
          <main className={cn('relative box-border min-h-full min-w-[460px] flex-1 @max-[780px]/settings-view:max-w-full @max-[780px]/settings-view:min-w-0', WIDTHS[size])}>{children}</main>
          <div className="mr-[21px] shrink-0 basis-9 self-stretch pt-15 @max-[780px]/settings-view:absolute @max-[780px]/settings-view:inset-y-0 @max-[780px]/settings-view:right-4 @max-[780px]/settings-view:mr-0">
            <div className="sticky top-15"><SettingsViewCloseButton onClick={onClose} /></div>
          </div>
        </div>
        {unsavedChanges && <div className="absolute right-[71px] bottom-0 left-0 z-2 box-border max-w-[740px] px-5 pb-5">{unsavedChanges}</div>}
      </div>
    </div>
  );
}

export function SettingsViewCloseButton({ onClick }: {
  /** Called when the button is clicked. The Escape key does not call it. */
  onClick?: () => void;
}) {
  return (
    <div className="flex flex-col items-center text-dc-interactive-text">
      <button type="button" aria-label="Close" className="peer flex size-9 cursor-pointer items-center justify-center rounded-full border-2 dc-focus-ring hover:bg-dc-interactive-background-hover hover:text-dc-interactive-text-hover active:translate-y-px active:bg-dc-interactive-background-active active:text-dc-interactive-text-active" onClick={onClick}>
        <Icon name="x-small" size={18} />
      </button>
      <span aria-hidden className="mt-1.5 text-[12px]/[16px] font-semibold peer-hover:text-dc-interactive-text-hover peer-active:text-dc-interactive-text-active">ESC</span>
    </div>
  );
}

export interface SettingsViewHeaderProps {
  /** The name of the page, or of the group of fields. */
  title: string;
  /** A smaller text under the title. A string is Discord Markdown. */
  description?: ReactNode;
  /** A mark after the title: a word such as `New`, which becomes a blue badge, or an element. */
  badge?: ReactNode;
  /** Buttons on the right of the title. */
  actions?: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

export function SettingsViewHeader({ title, description, badge, actions, className }: SettingsViewHeaderProps) {
  return (
    <header className={cn('mb-6 flex items-start justify-between gap-4 font-dc', className)}>
      <div className="flex min-w-0 flex-col gap-2">
        <h2 className="flex items-center gap-2 text-[20px]/[24px] font-semibold text-dc-text-strong">
          {title}
          {badge && <SettingsRowBadge>{badge}</SettingsRowBadge>}
        </h2>
        {description && <div className="text-[14px]/[18px] text-dc-text-subtle"><SettingsRowText>{description}</SettingsRowText></div>}
      </div>
      {actions}
    </header>
  );
}

export interface SettingsViewFieldSetProps extends Omit<SettingsViewHeaderProps, 'actions'> {
  /** The fields, below each other. Give each SettingsRow `flush`. */
  children?: ReactNode;
}

/** Fields under one heading. Its rows are SettingsRow with `flush`. */
export function SettingsViewFieldSet({ title, description, badge, children, className }: SettingsViewFieldSetProps) {
  const descriptionId = useId();
  return (
    <fieldset aria-describedby={description ? descriptionId : undefined} className={cn('flex flex-col gap-4 font-dc', className)}>
      <legend className="mb-3 flex items-center gap-2 text-[20px]/[24px] font-medium text-dc-text-strong">
        {title}
        {badge && <SettingsRowBadge>{badge}</SettingsRowBadge>}
      </legend>
      {description && <div id={descriptionId} className="-mt-2 text-[14px]/[18px] text-dc-text"><SettingsRowText>{description}</SettingsRowText></div>}
      <div className="flex flex-col gap-6">{children}</div>
    </fieldset>
  );
}
