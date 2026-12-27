import { useId, useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

export interface SegmentedControlOption {
  /** What `onChange` gets for this option. Give every option a different one. */
  readonly value: string;
  /** The text of the option. With an `icon` it is a tooltip in place of the text. */
  readonly label: string;
  /** A 16 pixel icon in place of the text. */
  readonly icon?: IconName;
  /** Dims this option. It cannot be chosen. */
  readonly disabled?: boolean;
}

export interface SegmentedControlProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
  /** The choices, from left to right. They share the width equally. */
  options: readonly SegmentedControlOption[];
  /** The value that is chosen. Change it yourself in `onChange`. */
  value?: string;
  /** The value that is chosen at first. Without it, that is the first option. */
  defaultValue?: string;
  /** Dims the whole box. Nothing can be chosen. */
  disabled?: boolean;
  /** Called with the value someone chooses. */
  onChange?: (value: string) => void;
}

export function SegmentedControl({ options, value, defaultValue = options[0]?.value, disabled, onChange, className, ...props }: SegmentedControlProps) {
  const [picked, setPicked] = useState(defaultValue);
  const name = useId();
  const current = value ?? picked;
  return (
    <div role="radiogroup" className={cn('flex h-10 w-full items-center gap-1 rounded-[12px] border border-dc-border-subtle bg-dc-background-base-lowest p-1 font-dc text-[14px]/none font-medium', disabled && 'opacity-30', className)} {...props}>
      {options.map((option) => (
        <Tooltip key={option.value} label={option.icon && !disabled ? option.label : ''}>
          <label
            className={cn(
              'dc-focus-ring flex h-8 flex-1 cursor-pointer items-center justify-center rounded-[8px] border border-transparent px-2 text-dc-text-subtle not-has-checked:hover:bg-dc-background-mod-subtle has-checked:border-dc-border-subtle has-checked:bg-dc-background-surface-high has-checked:text-dc-interactive-text-active has-disabled:cursor-not-allowed',
              !disabled && 'has-disabled:opacity-50',
            )}
          >
            <input
              type="radio"
              className="sr-only"
              name={name}
              value={option.value}
              aria-label={option.label}
              disabled={disabled || option.disabled}
              checked={option.value === current}
              onChange={() => {
                setPicked(option.value);
                onChange?.(option.value);
              }}
            />
            {option.icon ? <Icon name={option.icon} size={16} className="text-dc-interactive-icon" /> : option.label}
          </label>
        </Tooltip>
      ))}
    </div>
  );
}
