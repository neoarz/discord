import { cn } from '#utils';
import { Button } from '#components/button';
import { QUEST_CARD_BUTTONS, QuestCard, type QuestCardProps } from '#components/quest-card';
import missingQuestImage from '#assets/missing-quest.svg';

export interface QuestEmbedProps extends Omit<QuestCardProps, 'actions' | 'badges' | 'error' | 'expired' | 'hint' | 'progressing' | 'onPlay'> {
  /** You cannot accept quests for a while. The buttons are then "Temporarily Unavailable" and "Why?". */
  blocked?: boolean;
  /** The day it ended, such as "1/8". It takes the place of the main button, and hides `endsAt`. */
  endedAt?: string;
  /** Called by the button "Learn More". */
  onLearnMore?: () => void;
}

export function QuestEmbed({ state = 'available', buttonLabel = state === 'accepted' ? 'Claim Reward' : QUEST_CARD_BUTTONS[state].label, endsAt, blocked, endedAt, linkLabel, onLinkClick, loading, onClick, onLearnMore, className, ...props }: QuestEmbedProps) {
  const showLink = endedAt && state !== 'completed' && linkLabel;
  return (
    <QuestCard
      state={state}
      expired={Boolean(endedAt)}
      endsAt={endedAt ? undefined : endsAt}
      className={cn('max-w-[425px]', className)}
      actions={blocked ? (
        <>
          <Button variant="secondary" size="md" disabled>Temporarily Unavailable</Button>
          <Button size="md" variant="primary" onClick={onClick}>Why?</Button>
        </>
      ) : (
        <>
          <Button variant="secondary" size="md" onClick={showLink ? onLinkClick : onLearnMore}>{showLink || 'Learn More'}</Button>
          {endedAt ? <Button variant="secondary" size="md" disabled>Quest Ended {endedAt}</Button> : <Button size="md" variant="primary" loading={loading} disabled={state === 'accepted' && !onClick} onClick={onClick}>{buttonLabel}</Button>}
        </>
      )}
      {...props}
    />
  );
}

const REASONS = {
  region: "You're not eligible for this quest. Check out the Quests tab at the top of the Direct Messages list for available Quests!",
  private: 'This quest cannot be shared. Check out the Quests tab at the top of the Direct Messages list for available Quests!',
  mobile: "It's only available on mobile devices! You can find mobile quests in the settings of your iOS / Android Discord app",
  unknown: 'Something went wrong here. Try refreshing your client, or check out the Quests tab at the top of the Direct Messages list for available Quests!',
} as const;

export interface QuestEmbedUnavailableProps {
  /** Why you cannot see the quest. It sets the text. */
  reason?: keyof typeof REASONS;
  /** More classes for the box around the card. */
  className?: string;
  /** Called by the button "View Quests". */
  onClick?: () => void;
}

export function QuestEmbedUnavailable({ reason = 'region', className, onClick }: QuestEmbedUnavailableProps) {
  return (
    <div className={cn('@container mb-4 w-full max-w-[660px] min-w-70 font-dc', className)}>
      <article className="flex flex-col-reverse @min-[461px]:h-[250px] @min-[461px]:flex-row">
        <div className="flex flex-1 flex-col rounded-b-[8px] bg-dc-background-base-lowest p-4 dc-light:bg-dc-background-base-lower @min-[461px]:rounded-l-[8px] @min-[461px]:rounded-br-none @min-[461px]:pt-[38px]">
          <h3 className="text-[20px]/[24px] font-semibold text-dc-text-strong @min-[461px]:text-[24px]/[32px]">This was a Quest but...</h3>
          <p className="text-[12px]/[16px] font-medium text-dc-text @min-[461px]:text-[14px]/[18px]">{REASONS[reason]}</p>
          <Button size="md" variant="primary" className="mt-[50px] @min-[461px]:mt-auto @min-[461px]:self-start" onClick={onClick}>View Quests</Button>
        </div>
        <div className="flex flex-1 items-center justify-center rounded-r-[8px] bg-dc-background-base-lower p-4 dc-light:bg-dc-background-mod-normal"><img className="h-[180px] w-full object-contain" src={missingQuestImage} alt="" /></div>
      </article>
    </div>
  );
}
