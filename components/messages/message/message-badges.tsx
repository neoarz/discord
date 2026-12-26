import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const BADGE_CLASS = 'dc-focus-ring relative top-px ml-1 inline-flex cursor-pointer align-top indent-0';

export type MessageNewMemberBadgeProps = Omit<ComponentProps<'button'>, 'children'>;

export function MessageNewMemberBadge({ className, ...props }: MessageNewMemberBadgeProps) {
  return (
    <Tooltip label="I'm new here, say hi!">
      <button data-discord-name-badge type="button" aria-label="I'm new here, say hi!" className={cn(BADGE_CLASS, 'size-5 rounded-[4px] text-dc-text-feedback-positive', className)} {...props}>
        <Icon name="new-user" size={20} />
      </button>
    </Tooltip>
  );
}

export interface MessageLinkedRoleBadgeProps extends Omit<ComponentProps<'button'>, 'children' | 'color'> {
  /** The name of the role. */
  name: string;
  /** The color of the role, as any CSS color. Without it, the circle is gray. */
  color?: string;
}

export function MessageLinkedRoleBadge({ name, color = 'var(--dc-primary-300)', className, ...props }: MessageLinkedRoleBadgeProps) {
  return (
    <Tooltip label="Click to view">
      <button data-discord-name-badge type="button" className={cn(BADGE_CLASS, 'items-center rounded-[12px] bg-dc-background-mod-normal py-0.5 pr-2 pl-1 text-dc-interactive-text-active hover:text-dc-interactive-text-hover dc-light:text-dc-channels', className)} {...props}>
        <span className="mr-1 flex size-4 items-center justify-center rounded-full text-white" style={{ background: color }}><Icon name="link" size={12} /></span>
        <span className="max-w-[150px] truncate text-[12px]/[16px] font-semibold text-dc-text-strong">{name}</span>
      </button>
    </Tooltip>
  );
}
