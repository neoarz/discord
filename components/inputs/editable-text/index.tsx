import { cloneElement, isValidElement, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';

type SharedProps = Pick<ComponentProps<'input'>, 'id' | 'name' | 'placeholder' | 'maxLength' | 'disabled' | 'readOnly' | 'aria-label' | 'aria-labelledby' | 'aria-describedby' | 'aria-invalid'>;

export interface EditableTextProps extends SharedProps {
  /** The text. Change it yourself in `onChange` or `onCommit`. */
  value?: string;
  /** The text at first, when you do not set `value`. */
  defaultValue?: string;
  /** Lets the text have several lines. Enter then makes a new line and does not save. */
  multiline?: boolean;
  /** Makes it only as wide as its text. */
  fitContent?: boolean;
  /** A button at the end, such as a small [Button](/components/button) with an icon. It appears while you point at the text or edit it. */
  trailing?: ReactNode;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called with the text while someone types. */
  onChange?: (value: string) => void;
  /** Called with the new text by Enter and by leaving the field. */
  onCommit?: (value: string) => void;
  /** Classes for the box, such as a larger text size. */
  className?: string;
}

const FIELD_CLASS = 'absolute inset-y-0.5 left-0 w-full resize-none overflow-hidden border-0 bg-transparent px-[7px] py-px text-ellipsis outline-none [font:inherit] placeholder:text-dc-text-muted placeholder:italic placeholder:opacity-100 not-focus:cursor-pointer read-only:cursor-default';

export function EditableText({ value, defaultValue = '', multiline, fitContent, trailing, hovered, onChange, onCommit, className, ...props }: EditableTextProps) {
  const [text, setTyped] = useState(value ?? defaultValue);
  const [previous, setPrevious] = useState(value);
  const [saved, setSaved] = useState(text);
  const mouse = useRef(false);
  const locked = props.disabled || props.readOnly;
  const invalid = text === saved ? props['aria-invalid'] : undefined;
  const isRed = Boolean(invalid) && invalid !== 'false';
  if (previous !== value) {
    setPrevious(value);
    if (value !== undefined) {
      setTyped(value);
      if (text === saved) setSaved(value);
    }
  }

  function change(next: string) {
    setTyped(next);
    onChange?.(next);
  }

  function commit() {
    if (locked || text === saved) return;
    setSaved(text);
    onCommit?.(text);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.nativeEvent.isComposing || props.readOnly) return;
    if (event.key === 'Enter' && !multiline) commit();
    else if (event.key === 'Escape') change(saved);
    else return;
    event.preventDefault();
    event.stopPropagation();
  }

  const field = {
    ...props,
    'aria-invalid': invalid,
    value: text,
    className: cn(FIELD_CLASS, multiline ? 'wrap-break-word whitespace-pre-wrap' : 'whitespace-pre', Boolean(trailing) && 'w-[calc(100%-42px)]'),
    onChange: ({ currentTarget }: { currentTarget: { value: string } }) => change(currentTarget.value),
    onFocus: ({ currentTarget }: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setSaved(currentTarget.value);
      if (!mouse.current) currentTarget.setSelectionRange(currentTarget.value.length, currentTarget.value.length);
    },
    onMouseDown: () => { mouse.current = true; },
    onBlur: () => {
      mouse.current = false;
      commit();
    },
    onKeyDown: handleKeyDown,
  };
  return (
    <div
      data-discord-hovered={hovered || undefined}
      className={cn(
        'group/editable relative -my-[3px] box-border flex min-w-0 gap-1.5 rounded-[8px] py-[3px] font-dc text-[14px]/[18px] text-dc-text -outline-offset-1 outline-dc-border-strong transition-[background-color] duration-200',
        props.disabled && 'cursor-not-allowed opacity-50',
        'has-[:is(input,textarea):focus]:outline-2 has-[:is(input,textarea):focus]:-outline-offset-2',
        isRed ? ['bg-dc-input-background-error outline-1 outline-dc-input-border-error', !locked && 'dc-hover:outline-2 dc-hover:-outline-offset-2']
          : ['has-[:is(input,textarea):focus]:bg-dc-input-background has-[:is(input,textarea):focus]:outline-dc-input-border-active', !locked && 'dc-hover:bg-dc-input-background dc-hover:outline-1'],
        props.readOnly && 'outline-1 outline-dc-input-border-readonly',
        fitContent ? 'w-fit max-w-full' : 'w-full',
        className,
      )}
    >
      {multiline ? <textarea rows={1} {...field} /> : <input type="text" {...field} />}
      <span aria-hidden className={cn('invisible min-w-0 flex-1 overflow-hidden px-[7px]', multiline ? 'wrap-break-word whitespace-pre-wrap' : 'whitespace-pre', text === '' && 'italic')}>{text || props.placeholder}{'\u200b'}</span>
      {trailing && (
        <span inert={locked} className="z-1 mr-1 flex shrink-0 items-center opacity-0 group-focus-within/editable:opacity-100 group-dc-hover/editable:opacity-100 motion-safe:transition-opacity motion-safe:duration-50 motion-safe:ease-in motion-safe:group-focus-within/editable:duration-150 motion-safe:group-focus-within/editable:ease-out motion-safe:group-dc-hover/editable:duration-150 motion-safe:group-dc-hover/editable:ease-out">
          {locked && isValidElement<{ disabled?: boolean }>(trailing) ? cloneElement(trailing, { disabled: true }) : trailing}
        </span>
      )}
    </div>
  );
}
