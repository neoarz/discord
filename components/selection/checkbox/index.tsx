import { useId, useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

export interface CheckboxProps extends Omit<ComponentProps<'input'>, 'type'> {
  /** A 20 pixel icon before the label. It is drawn only with a label. */
  icon?: IconName;
  /** Smaller text under the label. It is drawn only with a label. */
  description?: string;
  /** Draws the label in a quieter color, as beside the buttons of a window. */
  subtle?: boolean;
}

/** A native checkbox: use `defaultChecked`, or `checked` with `onChange`. Children are the label. */
export function Checkbox({ icon, description, subtle, children, className, onChange, ...props }: CheckboxProps) {
  const labelId = useId();
  const descriptionId = useId();
  const hasLabel = Boolean(children) || children === 0;
  const [isTouched, setIsTouched] = useState(false);
  return (
    <label className={cn('group/checkbox dc-focus-ring relative flex cursor-pointer items-start gap-3 rounded-[8px] text-[16px]/[20px] text-dc-text-strong has-disabled:cursor-not-allowed has-disabled:opacity-50', className)}>
      <input
        type="checkbox"
        className="peer sr-only"
        aria-labelledby={hasLabel && !props['aria-label'] ? labelId : undefined}
        aria-describedby={hasLabel && description ? descriptionId : undefined}
        {...props}
        onChange={(event) => {
          setIsTouched(true);
          onChange?.(event);
        }}
      />
      <span
        className={cn(
          'relative flex size-5 shrink-0 items-center justify-center rounded-[4px] border border-dc-checkbox-border bg-dc-checkbox-background text-white',
          'peer-checked:border-dc-checkbox-border-selected peer-checked:bg-dc-background-brand',
          'peer-enabled:peer-not-checked:group-hover/checkbox:border-dc-checkbox-border-hover peer-enabled:peer-checked:group-hover/checkbox:bg-dc-control-primary-background-hover',
        )}
      >
        {isTouched && <span className="absolute size-[2.2px] animate-dc-dot-out rounded-full bg-current opacity-0 group-has-checked/checkbox:animate-dc-dot-in" />}
        <Icon name="checkmark-small-bold" size={18} className={cn('opacity-0 group-has-checked/checkbox:opacity-100', isTouched && 'animate-dc-check-out group-has-checked/checkbox:animate-dc-check-in')} />
      </span>
      {hasLabel && (
        <span className="min-w-0">
          <span id={labelId} className="flex gap-1">
            {icon && <Icon name={icon} size={20} className="shrink-0 text-dc-icon-strong" />}
            <span className={cn('min-w-0', subtle && 'text-dc-text-subtle')}>{children}</span>
          </span>
          {description && <span id={descriptionId} className="mt-1 block text-[14px]/[18px] text-dc-text-subtle">{description}</span>}
        </span>
      )}
    </label>
  );
}
