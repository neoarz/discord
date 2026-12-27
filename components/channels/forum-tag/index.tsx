import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Emoji } from '#components/emoji';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const SIZES = {
  sm: { pill: 'h-6 px-2 text-[12px]/[16px]', emoji: 'size-3' },
  md: { pill: 'h-8 px-3 text-[14px]/[18px]', emoji: 'size-3.5' },
} as const;

const VARIANTS = {
  danger: 'border-dc-border-feedback-critical bg-dc-background-feedback-mod-critical text-dc-text-feedback-critical',
  success: 'bg-dc-background-feedback-mod-positive text-dc-text-feedback-positive',
  warning: 'bg-dc-background-feedback-mod-warning text-dc-text-feedback-warning',
} as const;

const PILL_CLASS = 'inline-flex max-w-full items-center overflow-hidden rounded-[20px] border border-dc-border-subtle bg-dc-control-secondary-background font-dc font-semibold text-dc-control-secondary-text motion-safe:transition-[background-color] motion-safe:duration-200 motion-safe:ease-[ease]';

export interface ForumTagData {
  /** The text of the tag. */
  readonly name: string;
  /** An emoji before the name, or the URL of a custom one. */
  readonly emoji?: string;
}

export interface ForumTagProps extends Omit<ComponentProps<'button'>, 'name' | 'children' | 'ref'>, ForumTagData {
  /** Its height: 24 or 32 pixels. */
  size?: keyof typeof SIZES;
  /** A color for a tag that is not a button. A button ignores it. */
  variant?: keyof typeof VARIANTS;
  /** Draws it in blue: the forum is filtered by it, or the new post has it. */
  selected?: boolean;
  /** Makes it a button that shows a cross in place of the emoji while you point at it. Remove the tag in `onClick`. */
  removable?: boolean;
}

/** A tag of a forum. With `onClick` or `removable` it is a button. */
export function ForumTag({ name, emoji, size = 'md', variant, selected, disabled, removable, className, onClick, ...props }: ForumTagProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { pill, emoji: emojiClass } = SIZES[size];
  const isClickable = removable || onClick !== undefined;
  const isRemoving = removable && isHovered;
  const look = cn(
    PILL_CLASS,
    pill,
    selected && 'border-dc-brand-500 bg-dc-brand-500/15 text-dc-reaction-text-reacted dc-light:bg-dc-brand-160 dc-light:text-[#263378]',
    selected && !isClickable && !disabled && 'hover:bg-dc-opacity-blurple-32',
    variant && !isClickable && VARIANTS[variant],
    disabled && 'cursor-not-allowed opacity-50',
    className,
  );
  const content = (
    <>
      {emoji && !isRemoving && <Emoji value={emoji} className={cn('mr-1.5 shrink-0', emojiClass)} />}
      {isRemoving && (
        <span className="mr-1.5 flex size-3.5 shrink-0 items-center justify-center rounded-full bg-dc-background-surface-high">
          <Icon name="x-small" size={12} className="text-dc-text-strong" />
        </span>
      )}
      <span className="truncate">{name}</span>
    </>
  );
  if (!isClickable) return <span className={look} {...(props as ComponentProps<'span'>)}>{content}</span>;
  return (
    <button
      type="button"
      aria-label={`Filter by tag, ${name}`}
      aria-pressed={selected}
      disabled={disabled}
      className={cn(
        look,
        'dc-focus-ring enabled:cursor-pointer',
        selected
          ? 'enabled:hover:bg-dc-opacity-blurple-32 enabled:active:bg-dc-opacity-blurple-12'
          : 'enabled:hover:bg-dc-control-secondary-background-hover enabled:active:bg-dc-control-secondary-background-active',
      )}
      onClick={onClick}
      {...props}
      onPointerEnter={(event) => {
        setIsHovered(true);
        props.onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        setIsHovered(false);
        props.onPointerLeave?.(event);
      }}
    >
      {content}
    </button>
  );
}

export interface ForumTagOverflowProps {
  /** The tags that did not fit. The pill shows how many there are, and its tooltip shows the tags. */
  tags: readonly ForumTagData[];
  /** Its height: 24 or 32 pixels. Use the size of the tags beside it. */
  size?: keyof typeof SIZES;
  /** Classes for the pill. */
  className?: string;
}

export function ForumTagOverflow({ tags, size = 'sm', className }: ForumTagOverflowProps) {
  return (
    <Tooltip rich label={<span className="flex flex-wrap">{tags.map((tag) => <ForumTag key={tag.name} {...tag} size="sm" className="mx-0.5 my-1" />)}</span>}>
      <span className={cn(PILL_CLASS, SIZES[size].pill, 'text-dc-text', className)}>+{tags.length}</span>
    </Tooltip>
  );
}
