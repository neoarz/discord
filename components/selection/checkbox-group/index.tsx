import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Checkbox } from '#components/checkbox';
import type { IconName } from '#components/icon';

export interface CheckboxGroupOption {
  /** What `onChange` gets for this option. Give every option a different one. */
  readonly value: string;
  /** The text beside the checkbox. */
  readonly label: string;
  /** Smaller text under the label. */
  readonly description?: string;
  /** A 20 pixel icon before the label. */
  readonly icon?: IconName;
  /** Dims this option. It cannot be changed. */
  readonly disabled?: boolean;
}

export interface CheckboxGroupProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
  /** The checkboxes, from top to bottom. */
  options: readonly CheckboxGroupOption[];
  /** The values that are checked. Change them yourself in `onChange`. */
  value?: readonly string[];
  /** The values that are checked at first, when you do not set `value`. */
  defaultValue?: readonly string[];
  /** How many can be checked. Once that many are, the others are dimmed until one is unchecked. */
  max?: number;
  /** Dims all options. None of them can be changed. */
  disabled?: boolean;
  /** Called with all checked values after each change. */
  onChange?: (value: readonly string[]) => void;
}

/** Checkboxes below each other. Name it with `aria-label`. */
export function CheckboxGroup({ options, value, defaultValue = [], max = Infinity, disabled, onChange, className, ...props }: CheckboxGroupProps) {
  const [picked, setPicked] = useState(defaultValue);
  const checked = value ?? picked;

  function toggle(option: string) {
    const next = checked.includes(option) ? checked.filter((other) => other !== option) : [...checked, option];
    setPicked(next);
    onChange?.(next);
  }

  return (
    <div role="group" className={cn('flex flex-col gap-4 pt-2 pb-1', className)} {...props}>
      {options.map((option) => (
        <Checkbox
          key={option.value}
          value={option.value}
          icon={option.icon}
          description={option.description}
          disabled={disabled || option.disabled || (checked.length >= max && !checked.includes(option.value))}
          checked={checked.includes(option.value)}
          onChange={() => toggle(option.value)}
        >
          {option.label}
        </Checkbox>
      ))}
    </div>
  );
}
