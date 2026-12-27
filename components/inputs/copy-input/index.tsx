import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { cn, copyText } from '#utils';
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
  /** Keeps the box in one state, `failed` in red. Without it, a click turns the box green, or red if the browser does not allow copying, for one second. */
  state?: keyof typeof STATES;
  /** Shown in place of the value, which is still copied. Set an empty text to show nothing. */
  hiddenText?: string;
  /** Called with the value when someone clicks the button, also if copying fails. */
  onCopy?: (value: string) => void;
}

export function CopyInput({ value, label = 'Copy', copiedLabel = 'Copied', variant, state, hiddenText, disabled, onCopy, className, ...props }: CopyInputProps) {
  const [result, setResult] = useState<'copied' | 'failed'>();
  const [isPressed, setIsPressed] = useState(false);
  const shown = state ?? result ?? 'default';

  const [previous, setPrevious] = useState(value);
  if (previous !== value) {
    setPrevious(value);
    setResult(undefined);
  }
  const request = useRef<{ attempt: number; timer?: ReturnType<typeof setTimeout> }>({ attempt: 0 });
  useEffect(() => {
    const pending = request.current;
    return () => {
      pending.attempt++;
      clearTimeout(pending.timer);
    };
  }, [value]);

  async function copy() {
    const pending = request.current;
    const attempt = ++pending.attempt;
    clearTimeout(pending.timer);
    onCopy?.(value);
    const next = await copyText(value).then(() => 'copied' as const, () => 'failed' as const);
    if (pending.attempt !== attempt) return;
    setResult(next);
    pending.timer = setTimeout(() => setResult(undefined), 1000);
  }

  return (
    <div
      className={cn('flex h-10 overflow-hidden rounded-[8px] border font-dc text-[16px]/[20px] text-dc-text transition-[border-color] duration-200 ease-in-out outline-offset-0', !isPressed && 'has-[input:focus-visible]:outline-4 has-[input:focus-visible]:outline-dc-focus-ring', STATES[shown].box, disabled && 'cursor-not-allowed', className)}
    >
      <span className={cn('relative mr-2.5 flex min-w-0 flex-1', disabled && 'opacity-50')} onPointerDown={() => setIsPressed(true)} onBlur={() => setIsPressed(false)}>
        <input readOnly value={value} className={cn('min-w-0 flex-1 truncate bg-transparent pl-2.5 outline-none', disabled && 'cursor-not-allowed', hiddenText !== undefined && 'invisible')} onClick={({ currentTarget }) => currentTarget.select()} {...props} />
        {hiddenText !== undefined && <span className="absolute inset-0 truncate py-2.5 pl-2.5">{hiddenText}</span>}
      </span>
      <span role="status" className="sr-only">{shown === 'copied' && copiedLabel}</span>
      <Button variant={shown === 'default' ? (variant ?? 'secondary') : STATES[shown].variant} size="sm" disabled={disabled} className="my-1 mr-1 h-auto min-w-0 rounded-[4px] px-5 leading-4" onClick={copy}>{shown === 'copied' ? copiedLabel : label}</Button>
    </div>
  );
}
