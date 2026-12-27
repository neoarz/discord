import { cn } from '#utils';
import { EmojiButton } from '#components/emoji-button';
import { Icon, type IconName } from '#components/icon';

const STYLES = [
  { name: 'bold', icon: 'bold', label: 'Bold' },
  { name: 'italic', icon: 'italic', label: 'Italic' },
  { name: 'underline', icon: 'underline', label: 'Underline' },
  { name: 'strikethrough', icon: 'strikethrough', label: 'Strikethrough' },
  { name: 'quote', icon: 'quote', label: 'Quote' },
  { name: 'code', icon: 'angle-brackets', label: 'Code' },
  { name: 'spoiler', icon: 'eye', label: 'Spoiler' },
] as const satisfies readonly { name: string; icon: IconName; label: string }[];

export type FormattingToolbarStyle = (typeof STYLES)[number]['name'];

export interface FormattingToolbarProps {
  /** The buttons that look pressed: the styles the selected text already has. */
  selected?: readonly FormattingToolbarStyle[];
  /** The buttons to leave out, for an editor that does not know these styles. */
  excluded?: readonly FormattingToolbarStyle[];
  /** `floating` is dark with a small arrow below, for a spot above the selected text. `inline` is a bar on top of an editor, with an emoji button at the end. */
  type?: 'floating' | 'inline';
  /** Classes for the outside, such as its position. */
  className?: string;
  /** Called with the name of the style, such as `bold`. Change the text and `selected` yourself. */
  onSelect?: (style: FormattingToolbarStyle) => void;
  /** Called by the emoji button. Only `inline` has it. */
  onEmoji?: () => void;
}

export function FormattingToolbar({ selected = [], excluded = [], type = 'floating', className, onSelect, onEmoji }: FormattingToolbarProps) {
  const isInline = type === 'inline';
  return (
    <div
      role="toolbar"
      onMouseDown={isInline ? undefined : (event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      aria-label="Formatting"
      className={cn(
        'flex items-center',
        isInline
          ? '-mb-1 justify-between overflow-hidden rounded-t-[4px] bg-dc-background-mod-normal text-dc-interactive-text dc-light:bg-dc-background-base-lowest'
          : 'relative w-fit rounded-[4px] bg-dc-primary-800 text-dc-primary-300 shadow-[var(--dc-shadow-border),var(--dc-shadow-high)] after:absolute after:top-full after:left-[calc(50%-8px)] after:border-x-8 after:border-t-8 after:border-x-transparent after:border-t-dc-primary-800',
        className,
      )}
    >
      <div className={cn('flex h-8 overflow-hidden', !isInline && 'rounded-[4px]')}>
        {STYLES.filter(({ name }) => !excluded.includes(name)).map(({ name, icon, label }) => (
          <span key={name} className="flex">
            <button
              type="button"
              aria-label={label}
              aria-pressed={selected.includes(name)}
              className={cn(
                'dc-focus-ring flex w-8 cursor-pointer items-center justify-center -outline-offset-2 hover:bg-dc-interactive-background-hover aria-pressed:bg-dc-interactive-background-selected',
                !isInline && 'hover:text-dc-primary-100 aria-pressed:text-white',
              )}
              onClick={() => onSelect?.(name)}
            >
              <Icon name={icon} size={20} />
            </button>
            {name === 'strikethrough' && <span className={cn('m-1.5 h-5 w-px', isInline ? 'bg-dc-border-subtle' : 'bg-white/4')} />}
          </span>
        ))}
      </div>
      {isInline && (
        <EmojiButton className="mr-2 size-[18px] rounded-none dc-hover:bg-transparent" onClick={onEmoji} />
      )}
    </div>
  );
}
