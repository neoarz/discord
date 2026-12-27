import type { ReactNode } from 'react';
import { cn } from '#utils';
import { ChatBoxCloseButton } from '#components/chat-box';

export interface CommandFormOption {
  /** The gray label at the start of the option. */
  readonly name: string;
  /** What was filled in: text, or a Mention. Leave it out for an empty option. */
  readonly value?: ReactNode;
  /** Draws a red edge for a missing or wrong value once you leave the option. */
  readonly invalid?: boolean;
  /** Draws the edge of the option you are filling in. */
  readonly selected?: boolean;
}

export interface CommandFormProps {
  /** The name of the command, without the slash. */
  name: string;
  /** The options already added, in order. */
  options?: readonly CommandFormOption[];
  /** How many options you could still add, written at the end as `+1 more`. With 0 nothing is written. */
  remainingCount?: number;
  /** Classes for the outer box. */
  className?: string;
}

/** Pass it to a ChatBox as its children. */
export function CommandForm({ name, options = [], remainingCount = 0, className }: CommandFormProps) {
  return (
    <div className={cn('-mt-2 -mb-1 -ml-1 flex flex-wrap', className)}>
      <span className="mr-1 ml-1 pt-2 font-semibold">/{name}</span>
      {options.map((option, index) => (
        <span
          key={option.name}
          className={cn(
            'mt-1.5 flex max-w-[calc(100%-30px)] self-start rounded-[4px] border border-dc-background-base-lowest bg-dc-background-mod-normal dc-light:border-dc-interactive-background-selected dc-light:bg-dc-background-base-lower',
            index === options.length - 1 ? 'mr-1.5' : 'mr-2',
            option.selected && 'border-[Highlight]! dc-light:border-[Highlight]!',
            option.invalid && !option.selected && 'border-dc-red-400! dc-light:border-dc-red-400!',
          )}
        >
          <span className="shrink-0 rounded-l-[4px] bg-dc-background-surface-high px-2 py-px select-none dc-light:bg-dc-background-base-lowest">{option.name}</span>
          <span className="min-w-4 flex-1 px-2 py-px whitespace-pre-wrap">{option.value}</span>
        </span>
      ))}
      {remainingCount > 0 && <span className="flex-1 pt-2 pl-1 whitespace-nowrap text-dc-text-muted select-none">{trailingText(remainingCount, options.length > 0)}</span>}
    </div>
  );
}

function trailingText(count: number, hasOptions: boolean): string {
  if (hasOptions) return `+${count} more`;
  return `+${count} ${count === 1 ? 'option' : 'options'}`;
}

export interface CommandFormBarProps {
  /** The option you are filling in, or the command with its slash. */
  title: string;
  /** What the command or option is for, after the title. */
  description?: string;
  /** What is wrong with the value, in red in place of the description. */
  error?: string;
  /** Called by the close button. The bar stays until you remove it. */
  onClose?: () => void;
}

/** Explains the command or the option. Pass it to `bars` of the ChatBox. */
export function CommandFormBar({ title, description, error, onClose }: CommandFormBarProps) {
  return (
    <div className="flex items-center py-0.5 pl-4">
      <div className="flex min-w-0 flex-1 items-baseline gap-2 text-[14px]/[16px] font-medium">
        <span className="shrink-0 text-[16px]/[20px] font-semibold text-dc-interactive-text-active">{title}</span>
        <span className={cn('truncate', error ? 'text-dc-red-400' : 'text-dc-interactive-text')}>{error ?? description}</span>
      </div>
      <ChatBoxCloseButton label="Close" onClick={onClose} />
    </div>
  );
}
