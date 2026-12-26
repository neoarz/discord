import { useId, type ComponentProps } from 'react';
import { cn } from '#utils';
import type { IconName } from '#components/icon';
import { Radio } from '#components/radio';

export interface RadioGroupOption {
  /** What `onChange` gets for this option. Give every option a different one. */
  readonly value: string;
  /** The text beside the radio button. */
  readonly label: string;
  /** Smaller text under the label. */
  readonly description?: string;
  /** A 20 pixel icon before the label. */
  readonly icon?: IconName;
  /** Dims this option. It cannot be chosen. */
  readonly disabled?: boolean;
}

export interface RadioGroupProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
  /** The radio buttons, from top to bottom. */
  options: readonly RadioGroupOption[];
  /** The value that is chosen. Change it yourself in `onChange`. */
  value?: string;
  /** The value that is chosen at first. Without it and `value`, nothing is chosen. */
  defaultValue?: string;
  /** Dims all options. None of them can be chosen. */
  disabled?: boolean;
  /** Called with the value someone chooses. */
  onChange?: (value: string) => void;
}

/** Radio buttons below each other. Name it with `aria-label`. */
export function RadioGroup({ options, value, defaultValue, disabled, onChange, className, ...props }: RadioGroupProps) {
  const name = useId();
  return (
    <div role="radiogroup" className={cn('flex flex-col gap-4 pt-2 pb-1', className)} {...props}>
      {options.map((option) => (
        <Radio
          key={option.value}
          name={name}
          value={option.value}
          icon={option.icon}
          description={option.description}
          disabled={disabled || option.disabled}
          {...(value === undefined ? { defaultChecked: option.value === defaultValue } : { checked: option.value === value })}
          onChange={() => onChange?.(option.value)}
        >
          {option.label}
        </Radio>
      ))}
    </div>
  );
}
