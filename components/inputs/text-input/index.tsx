import { useEffect, useId, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode, type RefObject } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';

/** The box around every field you type in. `aria-invalid` on the field turns it red. */
export const TEXT_INPUT_BOX_CLASS = [
  'relative flex w-full items-center rounded-[8px] border border-dc-input-border bg-dc-input-background font-dc text-[16px]/[20px] text-dc-input-text -outline-offset-2 outline-dc-input-border-active transition-[border-color] duration-100',
  'has-[:is(input,textarea)[readonly]:enabled]:border-dc-input-border-readonly has-[:is(input,textarea):not([readonly]):focus]:border-dc-input-border-active has-[:is(input,textarea):not([readonly]):focus]:outline-2',
  'has-[[aria-invalid=true]]:border-dc-input-border-error has-[[aria-invalid=true]]:bg-dc-input-background-error has-[[aria-invalid=true]]:outline-dc-input-border-error has-[[aria-invalid=true]:not([readonly]):focus]:border-dc-input-border-error has-[[aria-invalid=true]:not([readonly]):enabled]:hover:outline-2',
  'has-[:is(input,textarea):disabled]:cursor-not-allowed has-[:is(input,textarea):disabled]:opacity-50',
].join(' ');

export const TEXT_INPUT_FIELD_CLASS = 'min-w-0 border-0 bg-transparent outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100 disabled:cursor-not-allowed';

/** Resetting a form puts the first text back without a change event. */
export function useFormReset(box: RefObject<HTMLElement | null>, onReset: () => void): void {
  useEffect(() => {
    const form = box.current?.closest('form');
    form?.addEventListener('reset', onReset);
    return () => form?.removeEventListener('reset', onReset);
  });
}

const SIZES = {
  sm: { box: 'min-h-8 text-[14px]/[18px]', slot: 'size-[22px]', input: 'h-[30px]' },
  md: { box: 'min-h-10', slot: 'size-[30px]', input: 'h-[38px]' },
} as const;

export interface TextInputProps extends Omit<ComponentProps<'input'>, 'size' | 'prefix'> {
  /** Its height: 32 or 40 pixels. */
  size?: keyof typeof SIZES;
  /** A 16 pixel icon at the start of the box. */
  icon?: IconName;
  /** Text before the value that cannot be edited, such as `discord.gg/`. */
  prefix?: string;
  /** Makes `prefix` a button with a line after it, and is called by a click on it. */
  onPrefixClick?: () => void;
  /** A picture or button at the start of the box, after `icon`. */
  leading?: ReactNode;
  /** A button or picture at the end of the box. The clear and reveal buttons take its place while they are shown. */
  trailing?: ReactNode;
  /** Shows a button that empties the box while it has text. It also calls `onChange`. */
  clearable?: boolean;
  /** Shows a button that makes a password readable. It needs `type="password"`, and hides the clear button. */
  revealable?: boolean;
  /** Shows the number of characters under the box, with `maxLength` beside it if you set that. */
  showCharacterCount?: boolean;
}

export function TextInput({ size = 'md', icon, prefix, onPrefixClick, leading, trailing, clearable, revealable, showCharacterCount, className, type, value, defaultValue, onChange, ...props }: TextInputProps) {
  const [typed, setTyped] = useState(String(defaultValue ?? ''));
  const boxRef = useRef<HTMLDivElement>(null);
  useFormReset(boxRef, () => setTyped(String(defaultValue ?? '')));
  const [revealed, setRevealed] = useState<boolean>();
  const countId = useId();
  const { box, slot, input } = SIZES[size];
  const text = String(value ?? typed);
  const isRevealShown = revealable && type === 'password';
  const isRevealed = Boolean(isRevealShown && !props.disabled && revealed);
  if ((!isRevealShown || props.disabled) && revealed !== undefined) setRevealed(undefined);
  const hasStart = Boolean(icon ?? prefix ?? leading);
  const isClearShown = clearable && text !== '' && !props.readOnly;
  const hasEnd = Boolean(isRevealShown || isClearShown || trailing);

  const field = (
    <div ref={boxRef} className={cn(TEXT_INPUT_BOX_CLASS, 'flex-wrap gap-1', box, hasStart && !onPrefixClick && 'pl-1', hasEnd && 'pr-1', !showCharacterCount && className)}>
      {icon && <span className={cn('flex shrink-0 items-center justify-center text-dc-input-icon', slot)}><Icon name={icon} size={16} /></span>}
      {leading && <span className="flex shrink-0 items-center">{leading}</span>}
      {prefix && onPrefixClick && <button type="button" disabled={props.disabled} className={cn('dc-focus-ring flex shrink-0 cursor-pointer items-center rounded-l-[7px] border-r border-dc-border-strong px-3 text-[16px]/[20px] whitespace-nowrap enabled:hover:bg-dc-control-icon-only-background-hover enabled:active:bg-dc-control-icon-only-background-active disabled:cursor-not-allowed', input)} onClick={onPrefixClick}>{prefix}</button>}
      {prefix && !onPrefixClick && <span className="shrink-0 self-baseline pl-1 text-dc-input-placeholder-text">{prefix}</span>}
      <input
        type={isRevealed ? 'text' : type}
        value={value}
        defaultValue={defaultValue}
        className={cn(TEXT_INPUT_FIELD_CLASS, 'min-w-[30%] flex-1 px-3', input, hasStart && 'pl-0', prefix && (onPrefixClick ? 'pl-2' : 'self-baseline'), hasEnd && 'pr-0')}
        onChange={(event) => {
          setTyped(event.currentTarget.value);
          onChange?.(event);
        }}
        {...props}
        aria-required={props['aria-required'] ?? props.required}
        aria-describedby={[props['aria-describedby'], showCharacterCount && countId].filter(Boolean).join(' ') || undefined}
        spellCheck={type === 'password' ? false : props.spellCheck}
        autoCorrect={props.autoCorrect ?? (type === 'password' ? 'off' : undefined)}
        autoCapitalize={props.autoCapitalize ?? (type === 'password' ? 'off' : undefined)}
      />
      {isRevealShown && <span aria-live="polite" className="sr-only">{revealed !== undefined && (isRevealed ? 'Password is visible.' : 'Password is hidden.')}</span>}
      {isRevealShown && <TextInputButton aria-label={isRevealed ? 'Hide Password' : 'View Password'} icon={isRevealed ? 'eye-slash' : 'eye'} size={size} disabled={props.disabled} onClick={() => setRevealed(!isRevealed)} />}
      {!isRevealShown && isClearShown && (
        <button type="button" aria-label="Clear" disabled={props.disabled} className={cn('dc-focus-ring flex shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-dc-icon-subtle enabled:hover:text-dc-icon-strong disabled:cursor-not-allowed', slot)} onClick={clearInput}>
          <Icon name="circle-x" size={16} />
        </button>
      )}
      {!isRevealShown && !isClearShown && trailing && <span className="flex shrink-0 items-center">{trailing}</span>}
    </div>
  );
  if (!showCharacterCount) return field;
  return (
    <div className={cn('w-full', className)}>
      {field}
      <TextInputCount id={countId} text={text} maxLength={props.maxLength} />
    </div>
  );
}

export interface TextInputCountProps {
  /** The id used to describe the input with its count. */
  id?: string;
  /** The text whose characters are counted. */
  text: string;
  /** The limit after the number, as in `20 / 128`. */
  maxLength?: number;
}

export function TextInputCount({ text, maxLength, id }: TextInputCountProps) {
  const remaining = maxLength === undefined ? undefined : maxLength - text.length;
  return (
    <>
      <p id={maxLength === undefined ? id : undefined} aria-hidden={maxLength !== undefined} className="mt-1 text-right text-[12px]/[16px] text-dc-text-subtle tabular-nums">{text.length}{maxLength !== undefined && ` / ${maxLength}`}</p>
      {remaining !== undefined && (
        <>
          <span id={id} className="sr-only">Character count, {remaining} {remaining === 1 ? 'character' : 'characters'} remaining</span>
          <span aria-live="assertive" className="sr-only">{remaining <= 0 && 'Character limit reached'}</span>
        </>
      )}
    </>
  );
}

/** React only notices a new value when it comes from the browser's own setter. */
function clearInput({ currentTarget }: MouseEvent<HTMLButtonElement>) {
  const input = currentTarget.parentElement?.querySelector<HTMLInputElement>(':scope > input');
  if (!input) return;
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, '');
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.focus();
}

export interface TextInputButtonProps extends ComponentProps<'button'> {
  /** The icon of the button: 16 pixels, or 12 with `size="sm"`. */
  icon: IconName;
  /** The tooltip and accessible name. Use `aria-label` in place of it when you do not want the tooltip. */
  label?: string;
  /** The same `size` as the TextInput around it. The button is 24 or 32 pixels. */
  size?: keyof typeof SIZES;
}

export function TextInputButton({ icon, label, size = 'md', className, ...props }: TextInputButtonProps) {
  const button = (
    <button
      type="button"
      aria-label={label}
      className={cn('dc-focus-ring flex shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-transparent text-dc-icon-strong enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover enabled:active:bg-dc-control-icon-only-background-active disabled:cursor-not-allowed', size === 'md' ? 'size-8' : 'size-6', className)}
      {...props}
    >
      <Icon name={icon} size={size === 'md' ? 16 : 12} />
    </button>
  );
  return label ? <Tooltip label={label}>{button}</Tooltip> : button;
}
