import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type User } from '#components/avatar';
import { Tooltip, TooltipContent } from '#components/tooltip';
import { Badge } from '#components/badge';
import { Icon, type IconName } from '#components/icon';

export interface BoostProgressProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The Boosts applied to this goal. */
  boostCount: number;
  /** Total Boosts, including those spent elsewhere. Controls the celebration beside the title. */
  totalBoostCount?: number;
  /** The Boosts that fill the bar. When they are reached, the bar shows a party emoji and only `boostCount`. */
  goal: number;
  /** Draw the hover state, for screenshots. */
  hovered?: boolean;
}

export function BoostProgress({ boostCount, totalBoostCount = boostCount, goal, hovered, className, ...props }: BoostProgressProps) {
  const percent = Math.min(100, (100 * boostCount) / goal);
  return (
    <button type="button" data-discord-hovered={hovered || undefined} className={cn('dc-focus-ring group/boost ml-2 block w-[calc(100%-8px)] cursor-pointer border-b border-dc-border-subtle px-1 pt-1 pb-3 font-dc text-[12px]/[16px] font-semibold text-dc-text', className)} {...props}>
      <span className="relative block">
        <span className="block h-[26px] rounded-full bg-dc-background-base-low shadow-[inset_0_0_0_1px_var(--dc-border-subtle)] transition-transform duration-200 group-dc-hover/boost:scale-x-102 group-dc-hover/boost:scale-y-110" />
        <span
          style={{ width: `calc(${percent}% - 4px)` }}
          className={cn(
            'absolute inset-0.5 rounded-full bg-linear-270 from-dc-guild-boosting-pink-refresh/40 to-dc-guild-boosting-pink-refresh/10 shadow-[0_1px_4px_0_#00000024,inset_0_0_4.6px_0_#ff4cd233] group-dc-hover/boost:from-dc-guild-boosting-pink-refresh/70 group-dc-hover/boost:to-dc-guild-boosting-pink-refresh/25',
            percent <= 5 && 'rounded-r-none',
          )}
        />
        <span className="absolute inset-x-2 inset-y-0 flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-0.5">
            <span className="truncate">Boost Goal</span>
            {totalBoostCount >= goal && <span className="truncate">&#x1F389;</span>}
          </span>
          <span className="flex min-w-0 items-center gap-0.5 opacity-70 group-dc-hover/boost:opacity-100">
            <span className="truncate">{boostCount >= goal ? `${boostCount} Boosts` : `${boostCount}/${goal} Boosts`}</span>
            <Icon name="chevron-small-right" size={12} className="shrink-0" />
          </span>
        </span>
      </span>
    </button>
  );
}

const LEVELS = {
  1: { icon: 'boost-gem-outline', boosts: 2 },
  2: { icon: 'boost-gem', boosts: 7 },
  3: { icon: 'boost-tier3', boosts: 14 },
} as const satisfies Record<number, { icon: IconName; boosts: number }>;

const LEVEL_STATES = {
  locked: { line: 'bg-dc-background-mod-strong', marker: 'bg-dc-background-mod-strong' },
  reached: { line: 'bg-dc-guild-boosting-pink', marker: 'bg-dc-guild-boosting-pink' },
  current: { line: 'bg-dc-background-mod-strong', marker: 'bg-dc-guild-boosting-pink' },
} as const;

const BoostCount = createContext<number | undefined>(undefined);

export interface BoostProgressLevelsProps extends ComponentProps<'ol'> {
  /** Boosts applied to levels. Fills the first segment and sets the progress in each tooltip. */
  boostCount?: number;
  /** People who boosted the server. Pass an empty list to show the invitation to boost. */
  users?: readonly User[];
  /** Total people if only some of their pictures are available. */
  userCount?: number;
}

export function BoostProgressLevels({ boostCount, users, userCount = users?.length ?? 0, className, children, ...props }: BoostProgressLevelsProps) {
  const shown = users?.slice(0, userCount === 5 ? 5 : 4) ?? [];
  const hiddenCount = userCount - shown.length;
  return (
    <ol className={cn('font-dc text-[14px]/[18px] font-medium text-dc-text', className)} {...props}>
      {users && (
        <li className={cn('relative pl-[38px]', userCount ? 'pb-6' : 'pb-4')}>
          <span className={cn('absolute left-1 size-4 rounded-full bg-dc-guild-boosting-pink', userCount ? 'top-[7px]' : 'top-0')} />
          <span className={cn('absolute -bottom-[21px] left-2.5 w-1 bg-dc-background-mod-strong', userCount ? 'top-[27px]' : 'top-5')}>
            <span className="block rounded-full bg-dc-guild-boosting-pink" style={{ height: `${Math.min(1, (boostCount ?? userCount) / LEVELS[1].boosts) * 100}%` }} />
          </span>
          {userCount ? (
            <>
              <div className="flex -space-x-2">
                {shown.map(({ name, avatar }) => <Avatar key={name} size={30} src={avatar} aria-label={name} />)}
                {hiddenCount > 0 && <span className="relative size-[30px] shrink-0 rounded-full bg-dc-primary-700 text-center text-[12px]/[30px] font-normal text-white">+{Math.min(hiddenCount, 99)}</span>}
              </div>
              <p className="mt-2 font-normal text-dc-text-muted"><strong className="font-medium text-dc-text">{userCount} extremely cool {userCount === 1 ? 'person' : 'people'}</strong> {userCount === 1 ? 'has' : 'have'} boosted this server</p>
            </>
          ) : (
            <>
              <p className="text-[16px]/[20px] text-dc-text-strong">No Server Boost</p>
              <p className="mt-1 font-normal">No one has bestowed Boosts to this server yet. See if any members would kindly bless your server for server-wide Boost Perks!</p>
            </>
          )}
        </li>
      )}
      <BoostCount value={boostCount}>{children}</BoostCount>
    </ol>
  );
}

export interface BoostProgressLevelProps {
  /** Sets the title, the gem, and the 2, 7 or 14 Boosts a locked level shows. */
  level: keyof typeof LEVELS;
  /** `current` is the highest level the server has reached, `reached` is one below it, and `locked` one above it. */
  state?: keyof typeof LEVEL_STATES;
  /** How far the line to the next level is filled, from 0 to 1. Only the `current` level shows it. */
  progress?: number;
  /** Content at the right of the title, in place of the number of Boosts or the word Unlocked, such as a button. */
  action?: ReactNode;
  /** BoostProgressPerks. Without them, only the bar with the title is drawn. */
  children?: ReactNode;
}

export function BoostProgressLevel({ level, state = 'locked', progress = 0, action, children }: BoostProgressLevelProps) {
  const boostCount = useContext(BoostCount);
  const { icon, boosts } = LEVELS[level];
  const { line, marker } = LEVEL_STATES[state];
  const isLocked = state === 'locked';
  return (
    <li className="group/level relative pb-6 pl-[38px] last:pb-0">
      <span className={cn('absolute top-[45px] -bottom-[21px] left-2.5 w-1 overflow-hidden group-last/level:hidden', line)}>
        {state === 'current' && <span className="absolute inset-x-0 -top-3 rounded-full bg-dc-guild-boosting-pink" style={{ height: `calc((100% + 24px) * ${progress})` }} />}
      </span>
      <Tooltip side="right" label={boostCount !== undefined && <TooltipContent title={`Level ${level}`}>{Math.min(boostCount, boosts)}/{boosts} Boosts</TooltipContent>}>
        <span className={cn('absolute top-[25px] left-1 flex size-4 items-center justify-center rounded-full text-white', marker, state === 'current' && 'scale-[1.625] shadow-[0_4px_8px_#0000003d]')}>
          {state === 'current' && <Icon name="checkmark-large" size={10} />}
        </span>
      </Tooltip>
      <div className="rounded-[8px] border border-dc-border-subtle bg-dc-background-mod-muted shadow-dc-low">
        <div className={cn('flex items-center rounded-t-[8px] border-b border-dc-border-subtle p-4', isLocked ? 'bg-dc-background-mod-subtle' : 'bg-dc-background-surface-high', !children && 'mb-4 rounded-[8px]')}>
          <Icon name={icon} size={32} className={cn('mr-4 shrink-0', isLocked ? 'text-dc-primary-500' : 'text-dc-guild-boosting-pink')} />
          <h3 className={cn('flex-1 text-[16px]/[20px] font-semibold text-dc-interactive-text', !isLocked && 'text-dc-interactive-text-active')}>Level {level}</h3>
          {action ?? (isLocked
            ? <><span className="text-[16px]/[20px] font-normal text-dc-text">{boosts} Boosts</span><Icon name="lock" size={30} className="ml-4 text-dc-icon-muted" /></>
            : <span className="rounded-[10px] bg-linear-to-r from-dc-guild-boosting-blue-for-gradients to-dc-guild-boosting-purple-for-gradients px-2 py-1 text-[12px]/[12px] font-medium text-white uppercase">Unlocked</span>)}
        </div>
        {children && (
          <div className="rounded-b-[8px] bg-dc-card-background p-4">
            {level > 1 && <p className="mb-4">Boosted servers get everything previous, and &mdash;</p>}
            <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">{children}</div>
          </div>
        )}
      </div>
    </li>
  );
}

export interface BoostProgressPerkProps {
  /** The icon before the text. */
  icon: IconName;
  /** The bold line. */
  title: string;
  /** The gray text under the title. */
  description?: string;
  /** Adds the New badge after the title. */
  new?: boolean;
}

export function BoostProgressPerk({ icon, title, description, new: isNew }: BoostProgressPerkProps) {
  return (
    <div className="flex text-[12px]/[16px]">
      <Icon name={icon} size={20} className="shrink-0" />
      <div className="ml-2.5">
        <h4 className="font-semibold text-dc-text-strong">{title}{isNew && <Badge variant="primary" className="ml-1 align-bottom">New</Badge>}</h4>
        {description && <p className="mt-1 text-dc-text-subtle">{description}</p>}
      </div>
    </div>
  );
}
