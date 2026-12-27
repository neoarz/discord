import { useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { QuestProgress } from '#components/quest-progress';
import { QuestReward, QuestRewardBonus, QuestRewardGlow } from '#components/quest-reward';
import { ServerBadgeStar } from '#components/server-badge';
import { TextButton } from '#components/text-button';
import { Tooltip } from '#components/tooltip';
import completionImage from '#assets/quest-completion.webp';

export type QuestCardAction = 'menu' | 'bonus' | 'details';

export interface QuestCardProps {
  /** The name of the quest, without the word Quest. */
  name: string;
  /** What you get, such as "700 Orbs" or "an Avatar Decoration". */
  reward: string;
  /** The URL of a picture of the reward, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
  rewardImage?: string;
  /** How many times more Orbs you get, such as 1.2. Draws a pill after the reward. */
  bonus?: number;
  /** You have Nitro. The pill for `bonus` then says "1.2x" in place of "Unlock 1.2x", and the card glows. */
  nitro?: boolean;
  /** You get the bonus through Xbox Game Pass. The pill is blue and has no Nitro icon. */
  xboxGamePass?: boolean;
  /** What to do. A long text is cut off until you point at the card. */
  description: string;
  /** Who pays for the quest, after "Promoted by". */
  promoter: string;
  /** The last day to do it, such as "1/8". Hidden once the reward is claimed. */
  endsAt?: string;
  /** A problem with your progress, in a line under "Promoted by" with a red icon and the button "See Details". */
  error?: string;
  /** Something to know about your progress, in the same line with a white icon. `error` takes its place. */
  hint?: string;
  /** The URL of the wide picture at the top. */
  image: string;
  /** The logo of the game over the picture, as text or a picture. */
  logo?: ReactNode;
  /** Badges in the top left corner of the picture. */
  badges?: ReactNode;
  /** How far you are. It sets the text of the button, and every state after `available` draws a ring around the reward. */
  state?: 'available' | 'accepted' | 'completed' | 'claimed';
  /** How much of the ring is green, from 0 to 100. Only used while `state` is `accepted`. */
  progress?: number;
  /** Progress is being recorded right now. Hides errors and hints. */
  progressing?: boolean;
  /** The quest has ended. Hides the bonus and the text over the ring. */
  expired?: boolean;
  /** The text of the main button, such as "Watch 30s". Without it, every `state` has its own. */
  buttonLabel?: string;
  /** Shows a spinner on the main button while you accept the quest or claim the reward. */
  loading?: boolean;
  /** The text of a second button for the site of the game, such as "Get the Game". */
  linkLabel?: string;
  /** Called by the play button on the picture, shown only when this is set. */
  onPlay?: () => void;
  /** Called by the main button. */
  onClick?: () => void;
  /** Called by the button that `linkLabel` adds. */
  onLinkClick?: () => void;
  /** Called by the three dots (`menu`), by the pill for `bonus` and by "See Details" (`details`). */
  onAction?: (action: QuestCardAction) => void;
  /** Draws it as if the pointer is over it, for screenshots: the whole text, and the progress over the reward. */
  hovered?: boolean;
  /** More classes for the card. */
  className?: string;
  /** Your own buttons in place of the ones at the bottom. */
  actions?: ReactNode;
}

export const QUEST_CARD_BUTTONS = {
  available: { label: 'Accept Quest', variant: 'primary' },
  accepted: { label: 'Quest Accepted', variant: 'secondary' },
  completed: { label: 'Claim Reward', variant: 'primary' },
  claimed: { label: 'View Reward', variant: 'primary' },
} as const;

const ROUND_BUTTON =
  'dc-focus-ring grid size-6 cursor-pointer place-items-center rounded-full bg-[color-mix(in_srgb,var(--dc-primary-700)_48%,transparent)] text-dc-interactive-text-active shadow-dc-medium backdrop-blur-[8px] transition-[background-color] duration-150 ease-in-out hover:bg-[color-mix(in_srgb,var(--dc-primary-700)_70%,transparent)] focus:bg-[color-mix(in_srgb,var(--dc-primary-700)_70%,transparent)] dc-light:bg-[color-mix(in_srgb,var(--dc-primary-100)_66%,transparent)] dc-light:hover:bg-dc-primary-100 dc-light:focus:bg-dc-primary-100';

const COLLAPSED_HEIGHT = 104;

export function QuestCard({ name, reward, rewardImage, bonus, nitro, xboxGamePass, description, promoter, endsAt, error, hint, image, logo, badges, state = 'available', progress = 0, progressing, expired, buttonLabel, loading, linkLabel, onPlay, onClick, onLinkClick, onAction, hovered, className, actions }: QuestCardProps) {
  const [textHeight, setTextHeight] = useState(COLLAPSED_HEIGHT);
  const [isInteracting, setIsInteracting] = useState(false);
  const isCut = textHeight > COLLAPSED_HEIGHT;
  const isOpen = hovered || isInteracting;
  const button = QUEST_CARD_BUTTONS[state];
  const isOrbs = rewardImage === undefined;
  const isClaimed = state === 'claimed';
  const isComplete = state === 'completed' || isClaimed;
  const problem = isComplete || progressing ? undefined : error ?? hint;
  const playLabel = isComplete ? 'Watch again' : state === 'accepted' ? 'Continue watching' : expired ? 'Watch' : 'Start Video Quest';

  return (
    <article
      aria-label={`${name} Quest`}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={() => setIsInteracting(false)}
      className={cn('flex max-h-79 w-full min-w-84 flex-col self-start overflow-hidden rounded-[10px] border border-dc-border-muted bg-dc-background-surface-high font-dc shadow-dc-low', className)}
    >
      <div className="relative isolate h-[150px] min-h-0 overflow-hidden dc-light:bg-black">
        <img className="absolute inset-x-0 top-0 -z-1 aspect-1320/370 w-full object-cover" src={image} alt={`${name} quest banner`} />
        <div className="absolute inset-x-0 top-0 -z-1 aspect-1320/370 max-h-[150px] w-full bg-[linear-gradient(to_top,var(--dc-background-surface-high)_0,color-mix(in_oklab,var(--dc-background-surface-high)_95%,transparent)_20.31%,transparent_100%)] dc-light:bg-[linear-gradient(to_top,#000_0,#00000080_20.31%,transparent_100%)]" />
        <div className="flex h-full flex-col">
          <div className="flex min-h-0 flex-1 flex-col p-3">
            <div className="flex justify-end gap-4">
              {badges && <div className="mr-auto flex items-center gap-2">{badges}</div>}
              {onPlay && (
                <Tooltip label={playLabel}>
                  <button type="button" aria-label="Play" className={ROUND_BUTTON} onClick={onPlay}><Icon name="play" size={16} /></button>
                </Tooltip>
              )}
              <button type="button" aria-label="Actions" className={ROUND_BUTTON} onClick={() => onAction?.('menu')}><Icon name="more-horizontal" size={16} /></button>
            </div>
            {logo && <div className="mt-auto mb-1 text-[20px]/[24px] font-bold text-white [&_:is(img,svg)]:max-h-[34px] [&_:is(img,svg)]:max-w-[121px] [&_:is(img,svg)]:object-contain">{logo}</div>}
            <div className={cn('flex items-start justify-between text-[14px]/[18px] font-medium text-dc-text-muted dc-light:text-dc-text-overlay-light', !logo && 'mt-auto')}>
              <span className="text-[16px]/none">
                <span className="align-middle text-[14px]/[18px]">Promoted by</span>
                <ServerBadgeStar aria-label="Verified" className="mx-[3px] text-dc-green-360"><Icon name="checkmark-small-bold" size={13} /></ServerBadgeStar>
                <span className="align-middle text-[14px]/[18px] text-dc-text-overlay-light">{promoter}</span>
              </span>
              {endsAt && !isClaimed && <span className="ml-1 shrink-0">Ends {endsAt}</span>}
            </div>
          </div>
          {problem && (
            <div className="flex shrink-0 items-center justify-between border-t border-dc-border-muted p-3 text-[12px]/[16px] font-medium text-dc-text-muted dc-light:text-dc-text-overlay-light">
              <span className="flex min-w-0 items-center gap-2">
                <Icon name={error ? 'circle-error' : 'circle-information'} size={16} className={cn('shrink-0', error ? 'text-[#f67774]' : 'text-dc-text dc-light:text-white')} />
                {problem}
              </span>
              {error && <TextButton size="sm" variant="always-white" className="ml-2 font-semibold" onClick={() => onAction?.('details')}>See Details</TextButton>}
            </div>
          )}
        </div>
      </div>
      <div className="relative isolate shrink-0">
        {!expired && bonus && nitro && <QuestRewardGlow className="-z-1" />}
        <div className="relative flex overflow-hidden transition-[max-height] duration-200" style={{ maxHeight: isOpen ? textHeight + 12 : COLLAPSED_HEIGHT }}>
          <div className="z-1 flex flex-col justify-center py-3 pl-3">
            {state === 'completed' && <div className="pointer-events-none absolute inset-0 motion-safe:animate-[dc-quest-completion_2s_ease-in-out_both] bg-[linear-gradient(180deg,rgba(45,199,113,.05),rgba(45,199,113,.1))] motion-reduce:hidden" />}
            {state !== 'available' ? (
              <div className="flex size-20 items-center justify-center">
                {isComplete && <span aria-hidden className="pointer-events-none absolute z-1 size-20 scale-140 bg-cover motion-reduce:bg-none!" style={{ backgroundImage: `url(${completionImage})` }} />}
                <QuestProgress size={76} value={state === 'accepted' ? progress : 100} text={isOpen && !expired ? `${Math.floor(progress)}%` : undefined}><QuestReward image={rewardImage} size="100%" /></QuestProgress>
              </div>
            ) : (
              <QuestReward image={rewardImage} size={80} className="rounded-[9.4px]" />
            )}
          </div>
          <div
            ref={(text) => {
              if (!text) return;
              const observer = new ResizeObserver(() => setTextHeight(text.scrollHeight));
              observer.observe(text);
              return () => observer.disconnect();
            }}
            className={cn('flex min-w-0 flex-col self-start p-3', !isCut && 'min-h-26 justify-center')}
          >
            <h3 className="mb-1 text-[12px]/[16px] font-bold tracking-[.02em] text-dc-text-brand uppercase">{name} Quest</h3>
            <div className="mb-0.5 flex flex-wrap items-center gap-x-2">
              <p className="text-[16px]/[20px] font-semibold text-dc-text-strong">
                {!isClaimed && 'Claim '}
                {isOrbs && <Icon name="orbs" size={14} className="relative top-px mr-[3px] inline align-baseline" />}
                {reward}
              </p>
              {!expired && bonus && <QuestRewardBonus value={bonus} nitro={nitro} xboxGamePass={xboxGamePass} onClick={() => onAction?.('bonus')} />}
            </div>
            <p className="text-[12px]/[16px] font-medium text-dc-text-muted">{description}</p>
          </div>
          {isCut && <div className={cn('pointer-events-none absolute inset-0 bg-linear-to-b from-transparent from-50% to-dc-background-base-lower transition-opacity duration-200', isOpen && 'opacity-0')} />}
        </div>
        <div className="flex min-h-[62px] items-center justify-center gap-2 border-t border-dc-border-subtle p-3 *:min-w-0 *:flex-1">
          {actions ?? (
            <>
              {linkLabel && <Button variant="secondary" size="md" onClick={onLinkClick}>{linkLabel}</Button>}
              {!(linkLabel && state === 'accepted' && !buttonLabel) && <Button size="md" loading={loading} variant={buttonLabel ? 'primary' : button.variant} disabled={state === 'accepted' && !buttonLabel} onClick={onClick}>{buttonLabel ?? button.label}</Button>}
            </>
          )}
        </div>
      </div>
    </article>
  );
}
