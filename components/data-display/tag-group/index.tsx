import { useState, type ComponentProps, type FocusEvent, type KeyboardEvent } from 'react';
import { cn } from '#utils';
import { Tag, type TagProps } from '#components/tag';

export interface TagGroupItem extends Pick<TagProps, 'icon' | 'emoji' | 'avatar' | 'image' | 'color' | 'disabled'> {
  /** What `onSelect` and `onRemove` get for this tag. Without it they get the label. Two tags with the same label need it. */
  readonly id?: string;
  /** The text of the tag. */
  readonly label: string;
}

export interface TagGroupProps extends Omit<ComponentProps<'div'>, 'onSelect' | 'children'> {
  /** The tags, in the order they are drawn. */
  tags: readonly TagGroupItem[];
  /** The height of all tags: 24, 30 or 40 pixels. Without it they are 40 pixels. */
  size?: TagProps['size'];
  /** `filter` gives all tags round ends. */
  variant?: TagProps['variant'];
  /** The ids of the selected tags. Change them yourself in `onSelect`. It also makes the tags selectable. */
  value?: string | readonly string[];
  /** The ids of the tags that are selected at first, when you do not set `value`. It also makes the tags selectable. */
  defaultValue?: string | readonly string[];
  /** Lets people select more than one tag. It also makes the tags selectable. */
  multiple?: boolean;
  /** Dims all tags. They cannot be selected or removed. */
  disabled?: boolean;
  /** Called with the ids of all selected tags after each change. It also makes the tags selectable. */
  onSelect?: (ids: readonly string[]) => void;
  /** Shows a remove button on every tag. A removed tag disappears by itself, and comes back when you take it out of `tags` and add it again. */
  removable?: boolean;
  /** Called once for each removed tag, with its id. It needs `removable`. */
  onRemove?: (id: string) => void;
}

const STEPS: Readonly<Record<string, number>> = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };

export function TagGroup({ tags, size, variant, value, defaultValue, multiple, disabled, onSelect, removable, onRemove, className, ...props }: TagGroupProps) {
  const [picked, setPicked] = useState<readonly string[]>([defaultValue ?? []].flat());
  const selected = value === undefined ? picked : [value].flat();
  const [removed, setRemoved] = useState<readonly string[]>([]);
  const [focused, setFocused] = useState<string>();
  const isSelectable = value !== undefined || defaultValue !== undefined || multiple || Boolean(onSelect);
  // Once a removed tag has left `tags`, it can be added again.
  const hidden = removed.filter((id) => tags.some((tag) => tagId(tag) === id));
  if (hidden.length < removed.length) setRemoved(hidden);
  const shown = tags.filter((tag) => !removed.includes(tagId(tag)));
  const enabled = shown.filter((tag) => !disabled && !tag.disabled).map(tagId);
  const tabStop = focused !== undefined && enabled.includes(focused) ? focused : enabled[0];

  function toggle(id: string) {
    const others = multiple ? selected.filter((other) => other !== id) : [];
    const next = selected.includes(id) ? others : [...others, id];
    setPicked(next);
    onSelect?.(next);
  }

  function remove(ids: readonly string[]) {
    setRemoved([...removed, ...ids]);
    for (const id of ids) onRemove?.(id);
  }

  function handleFocus({ currentTarget, target }: FocusEvent<HTMLElement>) {
    const tag = shown[[...currentTarget.children].findIndex((element) => element.contains(target))];
    if (tag) setFocused(tagId(tag));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const { key, currentTarget } = event;
    const index = enabled.findIndex((id) => id === focused);
    const id = enabled[index];
    if (id === undefined) return;
    const step = STEPS[key];
    if (step !== undefined) {
      event.preventDefault();
      focusTag(currentTarget, enabled.at((index + step) % enabled.length));
    } else if (removable && (key === 'Delete' || key === 'Backspace')) {
      event.preventDefault();
      const ids = isSelectable && selected.includes(id) ? enabled.filter((other) => selected.includes(other)) : [id];
      const rest = enabled.filter((other) => !ids.includes(other));
      focusTag(currentTarget, rest.find((other) => enabled.indexOf(other) > index) ?? rest.at(-1));
      remove(ids);
    }
  }

  function focusTag(group: HTMLElement, id: string | undefined) {
    const element = group.children[shown.findIndex((tag) => tagId(tag) === id)];
    const target = element instanceof HTMLButtonElement ? element : element?.querySelector('button');
    target?.focus();
  }

  return (
    <div role="group" className={cn('flex flex-wrap gap-2', className)} onFocus={handleFocus} onKeyDown={handleKeyDown} {...props}>
      {shown.map((tag) => {
        const id = tagId(tag);
        return (
          <Tag
            key={id}
            {...tag}
            size={size}
            variant={variant}
            disabled={disabled || tag.disabled}
            tabIndex={id === tabStop ? 0 : -1}
            selected={isSelectable && selected.includes(id)}
            onClick={isSelectable ? () => toggle(id) : undefined}
            onRemove={removable ? () => remove([id]) : undefined}
          >
            {tag.label}
          </Tag>
        );
      })}
    </div>
  );
}

function tagId({ id, label }: TagGroupItem): string {
  return id ?? label;
}
