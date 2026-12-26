import { useRef, useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { TEXT_INPUT_BOX_CLASS, TEXT_INPUT_FIELD_CLASS, TextInputCount, useFormReset } from '#components/text-input';

const SCROLLBAR = '[&::-webkit-scrollbar]:w-3.5 [&::-webkit-scrollbar-thumb]:rounded-[7px] [&::-webkit-scrollbar-thumb]:border-3 [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-(--dc-scrollbar-auto-thumb) [&::-webkit-scrollbar-thumb]:bg-clip-padding';

const LINE_HEIGHT = 21;
const PADDING = 24;
const SIDE_PADDING = 10;
const DIGIT_WIDTH = 7.23;

/** Discord keeps the text away from the edge by the width of a full count, such as `190 / 190`. */
function countPadding(maxLength: number): number {
  return DIGIT_WIDTH * (`${maxLength}`.length + `${maxLength} / `.length) + SIDE_PADDING;
}

export interface TextAreaProps extends ComponentProps<'textarea'> {
  /** Shows the number of characters under the box, with `maxLength` beside it if you set that. */
  showCharacterCount?: boolean;
  /** Grows with its text, then scrolls. `rows` is its smallest height, `maxRows` its largest. */
  autosize?: boolean;
  /** How many lines `autosize` can grow to. Without it, that is 354 pixels. */
  maxRows?: number;
}

export function TextArea({ showCharacterCount, autosize, maxRows, rows = 3, style, className, value, defaultValue, onChange, ...props }: TextAreaProps) {
  const [typed, setTyped] = useState(String(defaultValue ?? ''));
  const boxRef = useRef<HTMLDivElement>(null);
  useFormReset(boxRef, () => setTyped(String(defaultValue ?? '')));
  const box = (
    <div ref={boxRef} className={TEXT_INPUT_BOX_CLASS}>
      <textarea
        rows={rows}
        value={value}
        style={{ minHeight: autosize ? rows * LINE_HEIGHT + PADDING : undefined, maxHeight: autosize && maxRows ? maxRows * LINE_HEIGHT + PADDING : undefined, paddingRight: showCharacterCount && props.maxLength !== undefined ? countPadding(props.maxLength) : undefined, ...style }}
        defaultValue={defaultValue}
        className={cn(TEXT_INPUT_FIELD_CLASS, SCROLLBAR, autosize && 'field-sizing-content max-h-[354px]', 'block w-full resize-none px-2.5 py-3 leading-[normal]', className)}
        onChange={(event) => {
          setTyped(event.currentTarget.value);
          onChange?.(event);
        }}
        {...props}
      />
    </div>
  );
  if (!showCharacterCount) return box;
  return (
    <div className="w-full">
      {box}
      <TextInputCount text={String(value ?? typed)} maxLength={props.maxLength} />
    </div>
  );
}
