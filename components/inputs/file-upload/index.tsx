import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { TEXT_INPUT_BOX_CLASS } from '#components/text-input';

export interface FileUploadProps extends Omit<ComponentProps<'input'>, 'type' | 'value' | 'defaultValue' | 'placeholder' | 'onSelect'> {
  /** The text in the box while no file is chosen, and the accessible name. */
  placeholder?: string;
  /** The text of the button at the end. */
  buttonLabel?: string;
  /** The names of files that are shown as chosen at first. */
  defaultFileNames?: readonly string[];
  /** Called with all chosen files after each choice or drop. */
  onSelect?: (files: readonly File[]) => void;
}

export function FileUpload({ placeholder = 'Choose a file', buttonLabel = 'Browse', defaultFileNames = [], disabled, onSelect, onChange, onClick, className, ...props }: FileUploadProps) {
  const [names, setNames] = useState(defaultFileNames);
  return (
    <div className={cn(TEXT_INPUT_BOX_CLASS, 'group/upload grid min-h-10 grid-cols-[auto_1fr_auto] gap-2 pr-1 pl-2 focus-within:has-focus-visible:outline-2', className)}>
      <Icon name="upload" size={18} className="text-dc-interactive-text" />
      <span className={cn('truncate', names.length > 0 ? 'text-dc-text' : 'text-dc-text-muted')}>{names.length > 0 ? names.join(', ') : placeholder}</span>
      <span className="flex h-8 min-w-15 items-center justify-center rounded-[8px] border border-dc-control-secondary-border bg-dc-control-secondary-background px-[11px] text-[14px]/[18px] font-medium text-dc-control-secondary-text group-has-enabled/upload:group-hover/upload:bg-dc-control-secondary-background-hover group-has-enabled/upload:group-active/upload:bg-dc-control-secondary-background-active">{buttonLabel}</span>
      <input
        type="file"
        aria-label={placeholder}
        disabled={disabled}
        className="absolute inset-0 cursor-pointer opacity-0 file:cursor-pointer disabled:cursor-not-allowed"
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          // Empty, the field also reports the same file again. A cancelled choice gets its files back.
          const input = event.currentTarget;
          const chosen = new DataTransfer();
          for (const file of input.files ?? []) chosen.items.add(file);
          input.value = '';
          input.addEventListener('cancel', () => { input.files = chosen.files; }, { once: true });
        }}
        onChange={(event) => {
          const files = [...(event.currentTarget.files ?? [])];
          setNames(files.map(({ name }) => name));
          onSelect?.(files);
          onChange?.(event);
        }}
        {...props}
      />
    </div>
  );
}
