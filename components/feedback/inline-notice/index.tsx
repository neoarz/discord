import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';

const VARIANTS = {
  info: { icon: 'circle-information', iconClass: 'text-dc-icon-feedback-info', boxClass: 'border-dc-inlinenotice-border-info bg-dc-background-feedback-mod-info' },
  success: { icon: 'circle-check', iconClass: 'text-dc-icon-feedback-positive', boxClass: 'border-dc-inlinenotice-border-positive bg-dc-background-feedback-mod-positive' },
  warning: { icon: 'warning', iconClass: 'text-dc-icon-feedback-warning', boxClass: 'border-dc-inlinenotice-border-warning bg-dc-background-feedback-mod-warning' },
  danger: { icon: 'circle-error', iconClass: 'text-dc-icon-feedback-critical', boxClass: 'border-dc-inlinenotice-border-critical bg-dc-background-feedback-mod-critical' },
} as const satisfies Record<string, { icon: IconName; iconClass: string; boxClass: string }>;

export interface InlineNoticeProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The color of the box and the icon in it, chosen by what the notice says. */
  variant?: keyof typeof VARIANTS;
  /** A bold line above the text. */
  title?: string;
  /** A small button on the right. It moves under the text when the notice is narrower than 424 pixels or has a close button. */
  actions?: ReactNode;
  /** Called by the close button, shown only when this is set. Remove the notice yourself. */
  onClose?: () => void;
}

/** A colored box inside a page or a modal. The bar on top of the window is a Notice. */
export function InlineNotice({ variant = 'info', title, actions, onClose, className, children, ...props }: InlineNoticeProps) {
  const { icon, iconClass, boxClass } = VARIANTS[variant];
  return (
    <div className="@container/notice w-full overflow-hidden">
      <div className={cn('flex items-start gap-4 rounded-[8px] border p-3 font-dc text-[14px]/[18px] font-normal text-dc-text-strong', boxClass, className)} {...props}>
        <div className={cn('flex min-w-0 flex-1 flex-col gap-3', !onClose && '@min-[424px]/notice:flex-row @min-[424px]/notice:items-center')}>
          <div className="flex min-w-0 flex-1 gap-2">
            <span className={cn('flex h-[18px] shrink-0 items-center', iconClass)}><Icon name={icon} size={16} /></span>
            <div className="flex flex-col items-start gap-1 [&_a]:underline [&_ul]:mt-1 [&_ul]:list-disc [&_ul]:pl-4">
              {title !== undefined && <span className="font-semibold">{title}</span>}
              <div>{children}</div>
            </div>
          </div>
          {actions && <div className={cn('ml-6', !onClose && '@min-[424px]/notice:ml-0 @min-[424px]/notice:self-start')}>{actions}</div>}
        </div>
        {onClose && (
          <span className="flex h-[18px] shrink-0 items-center">
            <Button size="sm" icon="x-large" aria-label="Dismiss" onClick={onClose} />
          </span>
        )}
      </div>
    </div>
  );
}
