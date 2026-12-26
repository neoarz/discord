import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';

const STATES = {
  default: { box: 'border-dc-input-border bg-dc-input-background', variant: 'secondary' },
  copied: { box: 'border-dc-text-feedback-positive bg-dc-background-feedback-mod-positive', variant: 'success' },
  failed: { box: 'border-dc-text-feedback-critical bg-dc-background-feedback-mod-critical', variant: 'danger' },
} as const;

export interface CopyInputProps extends Omit<ComponentProps<'input'>, 'value' | 'onCopy'> {
  /** The text in the box, and what the button copies. */
  value: string;
  /** The text of the button. */
  label?: string;
  /** The text of the button after a click, while the box is green. */
  copiedLabel?: string;
  /** `primary` makes the button blue. Without it, the button is gray. */
  variant?: 'primary';
  /** Keeps the box in one state, `failed` in red. Without it, a click turns the box green, or red if the browser does not allow copying, until the pointer leaves it. */
  state?: keyof typeof STATES;
  /** Shown in place of the value, which is still copied. Set an empty text to show nothing. */
  hiddenText?: string;
  /** Called with the value when someone clicks the button, also if copying fails. */
  onCopy?: (value: string) => void;
}

export function CopyInput({ value, label = 'Copy', copiedLabel = 'Copied', variant, state, hiddenText, disabled, onCopy, className, ...props }: CopyInputProps) {
  const [result, setResult] = useState<'copied' | 'failed'>();
  const shown = state ?? result ?? 'default';

  async function copy() {
    onCopy?.(value);
    try {
      await navigator.clipboard.writeText(value);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  }

  return (
    <div
      className={cn('flex h-10 overflow-hidden rounded-[8px] border font-dc text-[16px]/[20px] text-dc-text transition-[border-color] duration-200 ease-in-out outline-offset-0 has-[input:focus-visible]:outline-4 has-[input:focus-visible]:outline-dc-focus-ring', STATES[shown].box, className)}
      onMouseLeave={() => setResult(undefined)}
    >
      <span className="relative mr-2.5 flex min-w-0 flex-1">
        <input readOnly value={value} disabled={disabled} className={cn('min-w-0 flex-1 truncate bg-transparent pl-2.5 outline-none disabled:cursor-not-allowed disabled:opacity-50', hiddenText !== undefined && 'invisible')} onClick={({ currentTarget }) => currentTarget.select()} {...props} />
        {hiddenText !== undefined && <span className={cn('absolute inset-0 truncate py-2.5 pl-2.5', disabled && 'opacity-50')}>{hiddenText}</span>}
      </span>
      <span role="status" className="sr-only">{shown === 'copied' && copiedLabel}</span>
      <Button variant={shown === 'default' ? (variant ?? 'secondary') : STATES[shown].variant} size="sm" disabled={disabled} className="my-1 mr-1 h-auto min-w-0 rounded-[4px] px-5 leading-4" onClick={copy}>{shown === 'copied' ? copiedLabel : label}</Button>
    </div>
  );
}
