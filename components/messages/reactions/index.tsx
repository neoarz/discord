import { Fragment, useState, type ReactNode } from 'react';
import { cn, isImageUrl } from '#utils';
import { Button } from '#components/button';
import { Emoji } from '#components/emoji';
import { Icon } from '#components/icon';
import { Popout } from '#components/popout';
import { Tooltip } from '#components/tooltip';
import { superReactionStyle } from './reactions-super';

export interface Reaction {
  /** The emoji: a character, or the URL of a custom one. An emoji can be in the list twice: once as a Super Reaction, and once without. */
  readonly emoji: string;
  /** How many people reacted, including you when `selected` is set. Leave it out to show only the emoji. */
  readonly count?: number;
  /** You reacted with this emoji, so it is blue. After a click on the emoji, Reactions keeps its state itself. */
  readonly selected?: boolean;
  /** The name without colons, such as `thumbsup`. Together with `count` it adds the tooltip that says who reacted. */
  readonly name?: string;
  /** The people the tooltip names, up to three in Discord. The rest of `count` becomes a number, such as `14 others`. */
  readonly userNames?: readonly string[];
  /** Makes it a Super Reaction, which glows. Set it to the main color of the emoji, such as `#ffcc4d`. */
  readonly superColor?: string;
  /** Adds "See emoji details" to the tooltip, for an emoji of a server you are not in. A click on it shows this. */
  readonly details?: ReactNode;
}

export interface ReactionsProps {
  /** The emoji in order. One with a `count` of 0 is not drawn. */
  reactions: readonly Reaction[];
  /** Shows the button at the end that adds another emoji. */
  showAddButton?: boolean;
  /** Disables reactions and hides the tooltip and the add button. */
  readOnly?: boolean;
  /** Adds a button such as `+3` for emoji that are not shown, as under a forum post. */
  hiddenCount?: number;
  /** You have Nitro, so the tooltip of a Super Reaction offers to add one. Without it the tooltip asks you to get Nitro. */
  hasNitro?: boolean;
  /** Called when you click an emoji, with the emoji, whether you now react with it, and whether it is a Super Reaction. Not called with `readOnly`. */
  onToggle?: (emoji: string, selected: boolean, isSuper: boolean) => void;
  /** What the button at the end opens, such as an EmojiPicker with `type="reaction"`. Call `add` with the chosen emoji: you then react with it, and the picker closes. */
  picker?: (add: (emoji: string) => void) => ReactNode;
  /** Called by the button at the end. */
  onAdd?: () => void;
  /** Called by the button that `hiddenCount` adds, and by a click on a tooltip with the emoji it is about. Discord then lists who reacted. */
  onViewAll?: (emoji?: string) => void;
  /** Called without `hasNitro`, by a click on a Super Reaction and by "Unlock with Nitro" in its tooltip. */
  onUnlockNitro?: () => void;
  /** Classes for the row. */
  className?: string;
}

const DIGIT_WIDTH = 12;
const TOOLTIP_DELAY_MS = 500;
const SUPER_TOOLTIP_DELAY_MS = 750;
const CHIP_CLASS =
  'dc-focus-ring me-1 mb-1 flex shrink-0 cursor-pointer items-center rounded-[8px] border border-transparent bg-dc-background-mod-subtle transition-[background-color,border-color] duration-100 ease-[ease] hover:border-dc-reaction-border-hover hover:bg-dc-reaction-background-hover hover:text-dc-interactive-text-active active:border-dc-reaction-border-active active:bg-dc-reaction-background-active';

const SUPER_CLASS = [
  'relative isolate text-[rgb(var(--super-dark-accent))] hover:text-[rgb(var(--super-dark-accent))] dc-light:text-[rgb(var(--super-light-accent))] dc-light:hover:text-[rgb(var(--super-light-accent))]',
  'bg-[rgb(var(--super-dark)/var(--super-dark-opacity))] hover:bg-[rgb(var(--super-dark)/var(--super-dark-opacity))] active:bg-[rgb(var(--super-dark)/var(--super-dark-opacity))]',
  'dc-light:bg-[rgb(var(--super-light)/var(--super-light-opacity))] dc-light:hover:bg-[rgb(var(--super-light)/var(--super-light-opacity))] dc-light:active:bg-[rgb(var(--super-light)/var(--super-light-opacity))]',
  'before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[8px] before:opacity-35 before:shadow-[0_0_16px_rgb(var(--super-dark-accent))] dc-light:before:shadow-[0_0_16px_rgb(var(--super-light-accent))]',
];
const SUPER_SELECTED_CLASS =
  'border-[rgb(var(--super-dark))] hover:border-[rgb(var(--super-dark))] active:border-[rgb(var(--super-dark))] dc-light:border-[rgb(var(--super-light))] dc-light:hover:border-[rgb(var(--super-light))] dc-light:active:border-[rgb(var(--super-light))]';

const keyOf = ({ emoji, superColor }: Reaction) => (superColor ? `super:${emoji}` : emoji);

export function Reactions({ reactions, showAddButton = true, readOnly, hiddenCount = 0, hasNitro = true, picker, onToggle, onAdd, onViewAll, onUnlockNitro, className }: ReactionsProps) {
  const [added, setAdded] = useState<readonly string[]>([]);
  const [toggled, setToggled] = useState<Readonly<Record<string, boolean>>>({});
  const all: readonly Reaction[] = [...reactions, ...added.filter((emoji) => !reactions.some((reaction) => keyOf(reaction) === emoji)).map((emoji) => ({ emoji, count: 0 }))];
  const shown = all
    .map((reaction) => {
      const isReacted = toggled[keyOf(reaction)] ?? reaction.selected ?? false;
      return { ...reaction, selected: isReacted, count: reaction.count === undefined ? undefined : reaction.count + Number(isReacted) - Number(reaction.selected ?? false) };
    })
    .filter(({ count }) => count !== 0);
  if (shown.length === 0) return null;

  function toggle(reaction: Reaction) {
    if (readOnly) return;
    if (reaction.superColor && !hasNitro) {
      onUnlockNitro?.();
      return;
    }
    const isReacted = !reaction.selected;
    setToggled({ ...toggled, [keyOf(reaction)]: isReacted });
    onToggle?.(reaction.emoji, isReacted, Boolean(reaction.superColor));
  }

  function add(emoji: string) {
    if (readOnly) return;
    setAdded([...added.filter((other) => other !== emoji), emoji]);
    if (shown.some((reaction) => keyOf(reaction) === emoji && reaction.selected)) return;
    setToggled({ ...toggled, [emoji]: true });
    onToggle?.(emoji, true, false);
  }

  const addButton = (
    <Tooltip label="Add Reaction">
      <button type="button" aria-label="Add Reaction" className={cn(CHIP_CLASS, 'px-[7px] py-[5px] text-dc-interactive-text')} onClick={onAdd}>
        <Icon name="reaction" size={18} />
      </button>
    </Tooltip>
  );

  return (
    <div data-discord-reactions="" onClick={(event) => event.stopPropagation()} className={cn('-mb-2 flex flex-wrap items-center pt-0.5 pb-1.5', className)}>
      {shown.map((reaction) => (
        <ReactionChip
          key={keyOf(reaction)}
          reaction={reaction}
          readOnly={readOnly}
          hasNitro={hasNitro}
          onToggle={() => toggle(reaction)}
          onView={() => onViewAll?.(reaction.emoji)}
          onUnlockNitro={onUnlockNitro}
        />
      ))}
      {hiddenCount > 0 && <button type="button" aria-label={`View all reactions, ${hiddenCount} more`} className={cn(CHIP_CLASS, 'self-stretch px-1.5 text-[14px]/[18px]')} onClick={() => onViewAll?.()}>+{hiddenCount}</button>}
      {showAddButton && !readOnly && (picker ? (
        <Popout
          content={(close) => picker((emoji) => {
            add(emoji);
            close();
          })}
        >
          {addButton}
        </Popout>
      ) : addButton)}
    </div>
  );
}

interface ChipProps extends Pick<ReactionsProps, 'readOnly' | 'hasNitro' | 'onUnlockNitro'> {
  readonly reaction: Reaction;
  readonly onToggle: () => void;
  readonly onView: () => void;
}

function ReactionChip(props: ChipProps) {
  const { reaction, readOnly, onToggle } = props;
  const { emoji, count, selected, name, superColor } = reaction;
  const emojiName = (name ?? (isImageUrl(emoji) ? '' : emoji)).replace(/[:_]/g, ' ').trim();
  const kind = superColor ? 'super reaction' : 'reaction';
  const action = selected ? `remove your ${kind}` : superColor ? 'super react' : 'react';
  const label = [emojiName, count !== undefined && `${count} ${kind}${count === 1 ? '' : 's'}`, `press to ${action}`].filter(Boolean).join(', ');
  const chip = (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      aria-disabled={readOnly}
      onClick={onToggle}
      style={superColor ? superReactionStyle(superColor) : undefined}
      className={cn(
        CHIP_CLASS,
        'px-1.5 py-0.5 font-semibold text-dc-text-subtle',
        readOnly && 'cursor-not-allowed',
        selected &&
          'border-dc-background-brand bg-dc-reaction-background-reacted text-dc-reaction-text-reacted hover:border-dc-background-brand hover:bg-dc-reaction-background-reacted hover:text-dc-reaction-text-reacted active:border-dc-background-brand active:bg-dc-reaction-background-reacted',
        superColor && SUPER_CLASS,
        superColor && selected && SUPER_SELECTED_CLASS,
      )}
    >
      <Emoji value={emoji} className="my-0.5 size-5 [&:is(span)]:text-[20px]/[20px] [&:is(span)]:text-dc-text [&:is(span)]:[font-variant-emoji:emoji]" />
      {count !== undefined && <span className="ml-1.5 text-center text-[16px]/[16px]" style={{ minWidth: DIGIT_WIDTH * String(count).length }}>{count}</span>}
    </button>
  );
  if (readOnly || !name || count === undefined) return chip;
  return <Tooltip rich ariaHidden className="max-w-[320px] p-0" delay={superColor ? SUPER_TOOLTIP_DELAY_MS : TOOLTIP_DELAY_MS} label={<ReactionTooltip {...props} name={name} count={count} />}>{chip}</Tooltip>;
}

function ReactionTooltip({ reaction, name, count, hasNitro, onToggle, onView, onUnlockNitro }: ChipProps & { name: string; count: number }) {
  const { emoji, superColor, selected, details } = reaction;
  return (
    <span className="block p-4 text-start">
      <button type="button" className="dc-focus-ring group/reactors flex cursor-pointer items-center text-start wrap-break-word hyphens-auto" onClick={onView}>
        <Emoji value={emoji} className="size-8 shrink-0" />
        <Reactors reaction={reaction} name={name} count={count} />
      </button>
      {superColor && (
        <span className="mt-3 flex items-center border-t border-dc-border-subtle pt-2 font-normal">
          {hasNitro && <Icon name="nitro-wheel" size={24} className="mr-[5px]" />}
          {selected ? (
            <span className="ml-3">You've sent this Super Reaction</span>
          ) : hasNitro ? (
            <button type="button" className="ml-3 cursor-pointer dc-focus-ring" onClick={onToggle}>Add Super Reaction</button>
          ) : (
            <span>
              Want to start the hype train? Get Nitro to add a Super Reaction.
              <Button variant="expressive" fullWidth className="mt-2" onClick={onUnlockNitro}>Unlock with Nitro</Button>
            </span>
          )}
        </span>
      )}
      {details && <EmojiDetails>{details}</EmojiDetails>}
    </span>
  );
}

function EmojiDetails({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  if (isOpen) return <span className="mt-4 block border-t border-dc-border-subtle pt-4 font-normal">{children}</span>;
  return (
    <button
      type="button"
      className="mt-2 flex w-full cursor-pointer justify-center rounded-[4px] bg-[color-mix(in_srgb,var(--dc-primary-300)_10%,transparent)] py-1.5 font-normal text-dc-interactive-text-hover transition-colors duration-125 dc-focus-ring hover:text-dc-interactive-text-active dc-light:bg-[color-mix(in_srgb,var(--dc-primary-700)_10%,transparent)]"
      onClick={(event) => {
        // A click that reaches the tooltip closes it.
        event.stopPropagation();
        setIsOpen(true);
      }}
    >
      See emoji details
      <Icon name="chevron-small-right" size={16} className="mt-0.5" />
    </button>
  );
}

function Reactors({ reaction, name, count }: { reaction: Reaction; name: string; count: number }) {
  const { userNames = [], superColor } = reaction;
  const others = Math.max(0, count - userNames.length);
  const noun = userNames.length === 0 ? ['person', 'people'] : ['other', 'others'];
  const rest = `${others} ${others === 1 ? noun[0] : noun[1]}`;
  const hasLink = userNames.length > 0 || others > 1;
  const people: ReactNode[] = [...userNames];
  if (others > 0) people.push(hasLink ? <span className="text-dc-text-link group-hover/reactors:underline">{rest}</span> : rest);
  const superVerb = userNames.length === 0 ? 'super reaction sent by' : 'Super reacted by';
  return (
    <span className="ml-3 font-normal">
      :{name}: {superColor ? superVerb : 'reacted by'}{' '}
      {people.map((person, index) => <Fragment key={index}>{index > 0 && separator(index, people.length)}{person}</Fragment>)}
    </span>
  );
}

function separator(index: number, count: number): string {
  if (index < count - 1) return ', ';
  return count > 2 ? ', and ' : ' and ';
}
