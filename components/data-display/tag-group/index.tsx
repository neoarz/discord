import { useImperativeHandle, useRef, useState, type ComponentProps, type FocusEvent, type KeyboardEvent } from 'react';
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

export function TagGroup({ tags, size, variant, value, defaultValue, multiple, disabled, onSelect, removable, onRemove, className, onFocus, onKeyDown, ref, ...props }: TagGroupProps) {
  const [picked, setPicked] = useState<readonly string[]>([defaultValue ?? []].flat());
  const selected = value === undefined ? picked : [value].flat();
  const [removed, setRemoved] = useState<readonly string[]>([]);
  const [focused, setFocused] = useState<string>();
  const range = useRef<{ start: string; end: string }>(undefined);
  const groupRef = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => groupRef.current as HTMLDivElement, []);
  const isSelectable = value !== undefined || defaultValue !== undefined || multiple || Boolean(onSelect);
  // Once a removed tag has left `tags`, it can be added again.
  const hidden = removed.filter((id) => tags.some((tag) => tagId(tag) === id));
  if (hidden.length < removed.length) setRemoved(hidden);
  const shown = tags.filter((tag) => !removed.includes(tagId(tag)));
  const enabled = shown.filter((tag) => !disabled && !tag.disabled).map(tagId);
  const tabStop = focused !== undefined && enabled.includes(focused) ? focused : enabled[0];

  function select(next: readonly string[]) {
    if (value === undefined) setPicked(next);
    onSelect?.(next);
  }

  function toggle(id: string) {
    const others = multiple ? selected.filter((other) => other !== id) : [];
    if (selected.includes(id)) return select(others);
    range.current = { start: id, end: id };
    select([...others, id]);
  }

  function between(start: string, end: string): readonly string[] {
    const ids = shown.map(tagId);
    const [first = 0, last = 0] = [ids.indexOf(start), ids.indexOf(end)].sort((a, b) => a - b);
    return first < 0 ? [] : ids.slice(first, last + 1);
  }

  function extend(id: string) {
    const start = range.current?.start ?? id;
    const old = between(start, range.current?.end ?? id);
    const added = between(start, id).filter((other) => enabled.includes(other));
    range.current = { start, end: id };
    select([...selected.filter((other) => !old.includes(other) && !added.includes(other)), ...added]);
  }

  function pick(id: string, hasShift: boolean) {
    if (multiple && hasShift) extend(id);
    else toggle(id);
  }

  function focusTag(id: string | undefined) {
    const group = groupRef.current;
    if (!group) return;
    const row = group.children[shown.findIndex((tag) => tagId(tag) === id)];
    if (row instanceof HTMLElement) row.focus();
    else group.focus();
  }

  function remove(id: string, ids: readonly string[]) {
    const rest = enabled.filter((other) => !ids.includes(other));
    const next = rest.find((other) => enabled.indexOf(other) > enabled.indexOf(id)) ?? rest.at(-1);
    if (range.current && ids.includes(range.current.start)) range.current = undefined;
    focusTag(next);
    setRemoved([...removed, ...ids]);
    if (ids.some((item) => selected.includes(item))) select(selected.filter((item) => !ids.includes(item)));
    for (const item of ids) onRemove?.(item);
  }

  function handleFocus(event: FocusEvent<HTMLDivElement>) {
    onFocus?.(event);
    const { currentTarget, target } = event;
    const tag = shown[[...currentTarget.children].findIndex((element) => element.contains(target))];
    if (tag) setFocused(tagId(tag));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || tabStop === undefined) return;
    const { key, shiftKey, ctrlKey, metaKey } = event;
    const index = enabled.indexOf(tabStop);
    const step = STEPS[key];
    const next = key === 'Home' ? enabled[0] : key === 'End' ? enabled.at(-1) : step === undefined ? undefined : enabled.at((index + step) % enabled.length);
    if (next !== undefined) {
      if (shiftKey && multiple && (step !== undefined || ctrlKey || metaKey)) extend(next);
      focusTag(next);
    } else if (multiple && (ctrlKey || metaKey) && key.toLowerCase() === 'a') {
      range.current = undefined;
      select(enabled);
    } else if (isSelectable && key === 'Escape' && selected.length) {
      range.current = undefined;
      select([]);
    } else if (isSelectable && (key === ' ' || key === 'Enter') && !(event.target instanceof HTMLButtonElement)) {
      if (!event.repeat) pick(tabStop, shiftKey);
    } else if (removable && (key === 'Delete' || key === 'Backspace')) {
      const ids = isSelectable && selected.includes(tabStop) ? enabled.filter((other) => selected.includes(other)) : [tabStop];
      remove(tabStop, ids);
    } else return;
    event.preventDefault();
  }

  return (
    <div ref={groupRef} role={shown.length ? 'grid' : 'group'} aria-multiselectable={multiple} tabIndex={!shown.length && !disabled ? 0 : -1} className={cn('flex flex-wrap gap-2', className)} onFocus={handleFocus} onKeyDown={handleKeyDown} {...props}>
      {shown.map((tag) => {
        const id = tagId(tag);
        return (
          <Tag
            key={id}
            {...tag}
            role="row"
            size={size}
            variant={variant}
            disabled={disabled || tag.disabled}
            tabIndex={disabled || tag.disabled ? undefined : id === tabStop ? 0 : -1}
            selected={isSelectable && selected.includes(id)}
            onClick={isSelectable ? ({ shiftKey }) => pick(id, shiftKey) : undefined}
            onRemove={removable ? () => remove(id, [id]) : undefined}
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
