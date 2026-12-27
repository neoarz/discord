import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { TextInput } from '#components/text-input';

export interface StepperProps extends Omit<ComponentProps<'div'>, 'onChange' | 'defaultValue'> {
  /** The number. Change it yourself in `onChange`. */
  value?: number;
  /** The number at first, when you do not set `value`. Without it, that is `min`. */
  defaultValue?: number;
  /** The smallest number. The minus button stops there, and an emptied field counts as this. */
  min?: number;
  /** The largest number. The plus button stops there. Without it there is no limit. */
  max?: number;
  /** How much a click on a button adds or takes away. */
  step?: number;
  /** Dims the field and both buttons. */
  disabled?: boolean;
  /** Called with the new number after a click or while someone types, always between `min` and `max`. */
  onChange?: (value: number) => void;
}

export function Stepper({ value, defaultValue, min = 0, max = Infinity, step = 1, disabled, onChange, className, ...props }: StepperProps) {
  const [picked, setPicked] = useState(defaultValue ?? min);
  const [draft, setDraft] = useState<string>();
  const current = Math.min(max, Math.max(min, value ?? picked));
  const isDraft = draft !== undefined;

  function change(next: number) {
    const inside = Math.min(max, Math.max(min, next));
    setDraft(undefined);
    setPicked(inside);
    onChange?.(inside);
  }

  function type(text: string) {
    const next = parseInt(text, 10);
    if (text === '' || text === '-') {
      change(min);
      // An emptied field or a lone minus stays as typed until there is a number.
      setDraft(text);
    } else if (!Number.isNaN(next)) change(next);
  }

  return (
    <div role="group" className={cn('flex w-fit items-center gap-1', className)} {...props}>
      <Button size="sm" icon="minus" aria-label="Decrement" disabled={disabled || isDraft || current <= min} onClick={(event) => { event.stopPropagation(); change(current - step); }} />
      <TextInput inputMode="numeric" aria-label={props['aria-label']} className="w-12" disabled={disabled} value={draft ?? current} onChange={({ currentTarget }) => type(currentTarget.value)} />
      <Button size="sm" icon="plus-small" aria-label="Increment" disabled={disabled || isDraft || current >= max} onClick={(event) => { event.stopPropagation(); change(current + step); }} />
    </div>
  );
}
