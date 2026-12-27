import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';

const VARIANTS = {
  info: { label: 'Info', icon: 'circle-information', iconClass: 'text-dc-icon-feedback-info', boxClass: 'border-dc-inlinenotice-border-info bg-dc-background-feedback-mod-info' },
  success: { label: 'Success', icon: 'circle-check', iconClass: 'text-dc-icon-feedback-positive', boxClass: 'border-dc-inlinenotice-border-positive bg-dc-background-feedback-mod-positive' },
  warning: { label: 'Warning', icon: 'warning', iconClass: 'text-dc-icon-feedback-warning', boxClass: 'border-dc-inlinenotice-border-warning bg-dc-background-feedback-mod-warning' },
  danger: { label: 'Error', icon: 'circle-error', iconClass: 'text-dc-icon-feedback-critical', boxClass: 'border-dc-inlinenotice-border-critical bg-dc-background-feedback-mod-critical' },
} as const satisfies Record<string, { label: string; icon: IconName; iconClass: string; boxClass: string }>;

export interface InlineNoticeProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The color of the box and the icon in it, chosen by what the notice says. */
  variant?: keyof typeof VARIANTS;
  /** Fades out and collapses the notice. */
  hidden?: boolean;
  /** A bold line above the text. */
  title?: string;
  /** A small button on the right. It moves under the text when the notice is narrower than 424 pixels or has a close button. */
  actions?: ReactNode;
  /** Called by the close button, shown only when this is set. Remove the notice yourself. */
  onClose?: () => void;
}

/** A colored box inside a page or a modal. The bar on top of the window is a Notice. */
export function InlineNotice({ variant = 'info', hidden, title, actions, onClose, className, children, ...props }: InlineNoticeProps) {
  const statusId = useId();
  const descriptionId = useId();
  const { label, icon, iconClass, boxClass } = VARIANTS[variant];
  return (
    <div className={cn(
      '@container/notice grid w-full',
      hidden ? 'invisible grid-rows-[0fr] [transition:grid-template-rows_150ms_ease-in_150ms,visibility_0s_300ms]' : 'grid-rows-[1fr] [transition:grid-template-rows_100ms_ease-out,visibility_0s]',
    )}>
      <div className="min-h-0 overflow-hidden">
        <div
          className={cn(
            'flex items-start gap-4 rounded-[8px] px-3 font-dc text-[14px]/[18px] font-normal text-dc-text-strong transition-[padding-top,padding-bottom,border-width] *:transition-opacity',
            hidden ? 'border-0 py-0 delay-150 duration-150 ease-in *:opacity-0 *:duration-150 *:ease-in' : 'border py-3 duration-100 ease-out *:delay-100 *:duration-200 *:ease-out',
            boxClass,
            className,
          )}
          {...props}
        >
          <div className={cn('flex min-w-0 flex-1 flex-col gap-3', !onClose && '@min-[424px]/notice:flex-row @min-[424px]/notice:items-center')}>
            <div className="flex min-w-0 flex-1 gap-2">
              <span className={cn('flex h-[18px] shrink-0 items-center', iconClass)}><Icon name={icon} size={16} /></span>
              <div className="flex flex-col items-start gap-1 [&_a]:underline [&_ul]:mt-1 [&_ul]:list-disc [&_ul]:pl-4">
                <span id={statusId} className="sr-only">{label}:</span>
                {title !== undefined && <span id={descriptionId} className="font-semibold">{title}</span>}
                <div id={title === undefined ? descriptionId : undefined}>{children}</div>
              </div>
            </div>
            {actions && <div className={cn('ml-6', !onClose && '@min-[424px]/notice:ml-0 @min-[424px]/notice:self-start')}>{actions}</div>}
          </div>
          {onClose && (
            <span className="flex h-[18px] shrink-0 items-center">
              <Button size="sm" icon="x-large" aria-label="Dismiss" aria-describedby={`${statusId} ${descriptionId}`} onClick={onClose} />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
