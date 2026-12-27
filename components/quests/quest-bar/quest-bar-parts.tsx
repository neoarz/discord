import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';

const BOX = 'mt-3 rounded-[8px] border border-dc-interactive-background-hover bg-dc-message-background-hover p-3';

export interface QuestBarPlatformsProps {
  /** Called by the two buttons, with the platform. */
  onSelect?: (platform: 'desktop' | 'console') => void;
  /** Classes for the outer box. */
  className?: string;
}

export function QuestBarPlatforms({ onSelect, className }: QuestBarPlatformsProps) {
  return (
    <div className={cn('mt-3 grid gap-2', className)}>
      <Button variant="secondary" size="sm" icon="screen" iconPosition="end" onClick={() => onSelect?.('desktop')}>Quest on Desktop</Button>
      <Button variant="secondary" size="sm" icon="game-controller" iconPosition="end" onClick={() => onSelect?.('console')}>Quest on Console</Button>
    </div>
  );
}

export interface QuestBarNoticeProps {
  /** The first line, such as "Switch to Desktop". */
  title: string;
  /** The text under it. */
  children: ReactNode;
  /** Classes for the box. */
  className?: string;
}

export function QuestBarNotice({ title, children, className }: QuestBarNoticeProps) {
  return (
    <div className={cn(BOX, className)}>
      <div className="mb-1.5 flex items-center gap-1.5">
        <Icon name="circle-error" size={16} className="shrink-0 text-dc-text-feedback-warning" />
        <h4 className="text-[14px]/[18px] font-medium text-dc-text">{title}</h4>
      </div>
      <p className="text-[12px]/[16px] text-pretty text-dc-text-muted">{children}</p>
    </div>
  );
}

export interface QuestBarStep {
  /** What to do. Give every step a different text. */
  readonly label: string;
  /** Fills the circle of the step with a check. The first step without it is the current one, and brighter. */
  readonly done?: boolean;
  /** The text of a link under the step, such as "Show Connections". */
  readonly linkLabel?: string;
  /** Called by the link. */
  readonly onLinkClick?: () => void;
}

export interface QuestBarStepsProps {
  /** The steps, in the order they are done. */
  steps: readonly QuestBarStep[];
  /** The heading over the steps. */
  title?: string;
  /** Goes under the steps, such as a QuestBarLaunchCheck. */
  children?: ReactNode;
  /** Classes for the box. */
  className?: string;
}

export function QuestBarSteps({ steps, title = 'Console Requirements', children, className }: QuestBarStepsProps) {
  const current = steps.findIndex(({ done }) => !done);
  return (
    <div className={cn(BOX, className)}>
      <h4 className="mb-3 text-[12px]/[16px] font-semibold text-dc-text-strong">{title}</h4>
      <ol>
        {steps.map(({ label, done, linkLabel, onLinkClick }, index) => {
          const hasNext = index < steps.length - 1;
          return (
            <li key={label} aria-current={index === current ? 'step' : undefined} className="flex gap-2.5">
              <span className="flex flex-col items-center">
                <span
                  className={cn(
                    'flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-dc-interactive-background-selected dc-light:border-dc-opacity-black-8',
                    index === current && 'border-white dc-light:border-black',
                    done && 'border-transparent bg-dc-brand-500 dc-light:border-transparent',
                  )}
                >
                  {done && <Icon name="checkmark-large-bold" size={14} className="shrink-0 text-white" />}
                </span>
                {hasNext && <span className={cn('min-h-3 w-0.5 flex-1', done ? 'bg-[linear-gradient(to_top,#fff_30%,#6b6e7b2e)] shadow-[0_0_5px_#ffffff80] dc-light:bg-black dc-light:bg-none' : 'bg-dc-interactive-background-selected')} />}
              </span>
              <span className={cn('flex flex-col items-start pt-[3px] text-[12px]/[16px] font-medium', index === current ? 'text-dc-text' : 'text-dc-text-muted', hasNext && 'pb-3')}>
                {label}
                {linkLabel && <button type="button" className="dc-focus-ring mt-1 cursor-pointer rounded-[4px] text-[10px]/[12px] font-normal text-dc-text-link hover:underline" onClick={onLinkClick}>{linkLabel}</button>}
              </span>
            </li>
          );
        })}
      </ol>
      {children}
    </div>
  );
}

export interface QuestBarLaunchCheckProps {
  /** The game to start. Leave it out for a quest that takes any of several games. */
  gameName?: string;
  /** Why the game was not found. The heading then says so, with a red icon. */
  error?: ReactNode;
  /** Opens the console setup guide linked below the error. */
  onConfigure?: () => void;
  /** Discord is looking for the game: the arrows turn and the text is dimmed. */
  loading?: boolean;
  /** Called by the round arrows. */
  onCheck?: () => void;
  /** Classes for the outer box. */
  className?: string;
}

export function QuestBarLaunchCheck({ gameName, error, onConfigure, loading, onCheck, className }: QuestBarLaunchCheckProps) {
  const title = error ? `${gameName ?? 'Eligible games'} not detected` : `Launched ${gameName ?? 'a game'}?`;
  return (
    <div className={cn('mt-4 border-t border-dc-border-subtle', className)}>
      <div className="mt-4 flex h-4 items-center gap-1">
        <Icon name="circle-error" size={16} className={cn('shrink-0', error ? 'text-dc-text-feedback-critical' : 'text-dc-text-feedback-warning')} />
        <h4 className="text-[12px]/[16px] font-medium">{title}</h4>
        <button type="button" aria-label="Check For Launches" className="dc-focus-ring ml-auto cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover active:text-dc-interactive-text-active disabled:cursor-default dc-light:text-[#0000007a]" disabled={loading} onClick={onCheck}>
          <Icon name="refresh" size={16} className={cn(loading && 'animate-spin motion-reduce:animate-none')} />
        </button>
      </div>
      <p className={cn('mt-2 text-[10px]/[12px] text-dc-text-muted', loading && 'opacity-50')}>
        {error ?? `We automatically check for launched games, but no one’s perfect. Hit the refresh button to check if you’ve launched ${gameName ? `${gameName}.` : 'any eligible games on your connected console'}`}
      </p>
      {error && (
        <p className={cn('mt-2 text-[10px]/[12px] text-dc-text-muted', loading && 'opacity-50')}>
          See how to <button type="button" onClick={onConfigure} className="dc-focus-ring cursor-pointer text-dc-text-link hover:underline">configure your console</button> to participate in this quest.
        </p>
      )}
    </div>
  );
}
