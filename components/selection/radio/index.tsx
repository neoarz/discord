import { useId, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

export interface RadioProps extends Omit<ComponentProps<'input'>, 'type'> {
  /** A 20 pixel icon before the label. */
  icon?: IconName;
  /** Smaller text under the label. */
  description?: string;
}

/** A native radio button: give a group the same `name`. Children are the label. */
export function Radio({ icon, description, children, className, ...props }: RadioProps) {
  const labelId = useId();
  const descriptionId = useId();
  const hasLabel = Boolean(children) || children === 0;
  return (
    <label className={cn('group/radio dc-focus-ring relative flex cursor-pointer items-start gap-3 rounded-[8px] text-[16px]/[20px] text-dc-text has-disabled:cursor-not-allowed has-disabled:opacity-50', className)}>
      <input
        type="radio"
        className="peer sr-only"
        aria-labelledby={hasLabel && !props['aria-label'] ? labelId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        {...props}
      />
      <svg
        className={cn(
          'shrink-0 overflow-visible rounded-full fill-dc-radio-background stroke-dc-checkbox-border',
          'peer-enabled:peer-not-checked:group-hover/radio:stroke-dc-checkbox-border-hover',
        )}
        width={20}
        height={20}
        viewBox="0 0 40 40"
        aria-hidden
      >
        <circle cx={20} cy={20} r={20} strokeWidth={2} className="group-has-checked/radio:fill-dc-background-brand group-has-checked/radio:stroke-dc-checkbox-border-selected" />
        <circle
          cx={20}
          cy={20}
          r={20}
          strokeWidth={2}
          className="origin-center scale-0 fill-dc-background-brand stroke-dc-checkbox-border-selected transition-[scale] duration-160 group-has-checked/radio:scale-100 group-has-checked/radio:duration-225 group-has-checked/radio:ease-dc-radio-fill group-[:has(:checked):not(:has(:disabled)):hover]/radio:fill-dc-control-primary-background-hover"
        />
        <circle cx={20} cy={20} r={8} className="origin-center scale-0 fill-white stroke-none transition-[scale] duration-250 group-has-checked/radio:scale-100 group-has-checked/radio:duration-333 group-has-checked/radio:ease-dc-radio-dot" />
      </svg>
      {(hasLabel || description || icon) && (
        <span className="min-w-0">
          <span id={labelId} className="flex gap-1">
            {icon && <Icon name={icon} size={20} className="shrink-0 text-dc-icon-strong" />}
            <span className="min-w-0">{children}</span>
          </span>
          {description && <span id={descriptionId} className="mt-1 block text-[14px]/[18px] text-dc-text-subtle">{description}</span>}
        </span>
      )}
    </label>
  );
}
