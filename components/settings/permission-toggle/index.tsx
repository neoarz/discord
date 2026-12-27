import { useState } from 'react';
import { cn } from '#utils';
import { movePickerFocus } from '#components/theme-picker';
import { Icon, type IconName } from '#components/icon';

export type PermissionToggleValue = 'deny' | 'passthrough' | 'allow';

const CHOICES = [
  { value: 'deny', label: 'Deny', icon: 'x-small', className: 'rounded-l-[8px] text-dc-icon-feedback-critical aria-checked:bg-dc-control-critical-primary-background aria-checked:text-dc-control-critical-primary-text aria-checked:hover:bg-dc-control-critical-primary-background-hover aria-checked:active:bg-dc-control-critical-primary-background-active' },
  { value: 'passthrough', label: 'Passthrough', icon: 'slash', className: 'aria-checked:bg-dc-interactive-background-selected aria-checked:text-dc-interactive-icon-active' },
  { value: 'allow', label: 'Allow', icon: 'checkmark-large', className: 'rounded-r-[8px] text-dc-icon-feedback-positive aria-checked:bg-dc-control-connected-background aria-checked:text-dc-control-connected-text aria-checked:hover:bg-dc-control-connected-background-hover aria-checked:active:bg-dc-control-connected-background-active' },
] as const satisfies readonly { value: PermissionToggleValue; label: string; icon: IconName; className: string }[];

export interface PermissionToggleProps {
  /** The name of the permission. It is only read by screen readers. */
  label?: string;
  /** The current choice, when you keep it yourself. Change it in `onChange`. */
  value?: PermissionToggleValue;
  /** The choice at first, when the toggle keeps it itself. */
  defaultValue?: PermissionToggleValue;
  /** Draws it faded and keeps the choice as it is. */
  disabled?: boolean;
  /** Called with the new choice. */
  onChange?: (value: PermissionToggleValue) => void;
  /** Classes for the box around the three buttons. */
  className?: string;
  /** The ID of the box around the three buttons. A SettingsRow sets it. */
  id?: string;
  /** The ID of a visible name, in place of `label`. A SettingsRow sets it. */
  'aria-labelledby'?: string;
  /** The ID of a visible description. A SettingsRow sets it. */
  'aria-describedby'?: string;
}

export function PermissionToggle({ label, value, defaultValue = 'passthrough', disabled, onChange, className, ...props }: PermissionToggleProps) {
  const [picked, setPicked] = useState(defaultValue);
  const selected = value ?? picked;
  return (
    <div role="radiogroup" aria-orientation="horizontal" aria-disabled={disabled} aria-label={label} onKeyDown={movePickerFocus} className={cn('box-border grid h-7 w-24 grid-flow-col rounded-[8px] border border-dc-border-muted', disabled && 'cursor-not-allowed opacity-50', className)} {...props}>
      {CHOICES.map((choice) => (
        <button
          key={choice.value}
          type="button"
          role="radio"
          aria-label={label ? `${label}, ${choice.label}` : choice.label}
          aria-checked={selected === choice.value}
          tabIndex={selected === choice.value ? 0 : -1}
          disabled={disabled}
          className={cn('flex cursor-pointer items-center justify-center bg-dc-background-base-low transition-colors duration-50 ease-in focus-visible:relative focus-visible:z-1 focus-visible:outline-4 focus-visible:outline-dc-focus-ring hover:bg-dc-interactive-background-hover hover:duration-150 hover:ease-out disabled:cursor-not-allowed', choice.className)}
          onClick={() => {
            if (selected === choice.value) return;
            setPicked(choice.value);
            onChange?.(choice.value);
          }}
        >
          <Icon name={choice.icon} size={16} />
        </button>
      ))}
    </div>
  );
}
