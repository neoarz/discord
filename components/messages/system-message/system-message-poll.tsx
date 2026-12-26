import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Emoji } from '#components/emoji';
import { IconCircleCheck } from '#components/icon';
import { MarkdownInline } from '#components/markdown';

export interface SystemMessagePollCardProps {
  /** The winning answer. Leave it out for a tie, or when nobody voted. */
  answer?: string;
  /** The emoji of the winning answer, in a square at the left: a character, or the URL of a custom one. */
  emoji?: string;
  /** The share of the votes, from 0 to 100. Leave it out when nobody voted. */
  percent?: number;
  /** Called by "View Poll". */
  onView?: () => void;
}

const NO_VOTES_ICON = 'M12 23C18.0751 23 23 18.0751 23 12C23 5.92487 18.0751 1 12 1C5.92487 1 1 5.92487 1 12C1 18.0751 5.92487 23 12 23ZM5.70711 9.29289C5.31658 8.90237 4.68342 8.90237 4.29289 9.29289C3.90237 9.68342 3.90237 10.3166 4.29289 10.7071L5.08579 11.5L4.29289 12.2929C3.90237 12.6834 3.90237 13.3166 4.29289 13.7071C4.68342 14.0976 5.31658 14.0976 5.70711 13.7071L6.5 12.9142L7.29289 13.7071C7.68342 14.0976 8.31658 14.0976 8.70711 13.7071C9.09763 13.3166 9.09763 12.6834 8.70711 12.2929L7.91421 11.5L8.70711 10.7071C9.09763 10.3166 9.09763 9.68342 8.70711 9.29289C8.31658 8.90237 7.68342 8.90237 7.29289 9.29289L6.5 10.0858L5.70711 9.29289ZM15.2929 9.29289C15.6834 8.90237 16.3166 8.90237 16.7071 9.29289L17.5 10.0858L18.2929 9.29289C18.6834 8.90237 19.3166 8.90237 19.7071 9.29289C20.0976 9.68342 20.0976 10.3166 19.7071 10.7071L18.9142 11.5L19.7071 12.2929C20.0976 12.6834 20.0976 13.3166 19.7071 13.7071C19.3166 14.0976 18.6834 14.0976 18.2929 13.7071L17.5 12.9142L16.7071 13.7071C16.3166 14.0976 15.6834 14.0976 15.2929 13.7071C14.9024 13.3166 14.9024 12.6834 15.2929 12.2929L16.0858 11.5L15.2929 10.7071C14.9024 10.3166 14.9024 9.68342 15.2929 9.29289ZM9.08869 17.5563C8.78148 18.0152 8.16038 18.1382 7.70142 17.831C7.24247 17.5238 7.11947 16.9027 7.42669 16.4437C8.41166 14.9723 10.092 14 11.9999 14C13.9078 14 15.5881 14.9723 16.5731 16.4437C16.8803 16.9027 16.7573 17.5238 16.2984 17.831C15.8394 18.1382 15.2183 18.0152 14.9111 17.5563C14.2815 16.6158 13.2124 16 11.9999 16C10.7874 16 9.71825 16.6158 9.08869 17.5563Z';

export function SystemMessagePollCard({ answer, emoji, percent, onView }: SystemMessagePollCardProps) {
  const picture = pollPicture(emoji, percent);
  return (
    <div className={cn('mt-2 mb-1 flex max-w-[410px] items-center gap-2 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high px-4 py-2 text-dc-text', picture && 'max-w-[402px] pl-2')}>
      {picture && <span className="flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-dc-background-mod-subtle">{picture}</span>}
      <div className="mr-auto flex min-w-0 flex-col gap-0.5 text-[12px]/[16px] font-medium text-dc-text-muted">
        <span className="flex items-center gap-1 text-[14px]/[18px] font-semibold text-dc-text">
          <span className="truncate">{answer ? <MarkdownInline type="poll">{answer}</MarkdownInline> : percent === undefined ? 'There was no winner' : 'The results were tied'}</span>
          {answer && <IconCircleCheck size={16} className="shrink-0 text-[#008545] [&>circle]:fill-white" />}
        </span>
        {percent !== undefined && <span>{answer && 'Winning answer • '}{percent}%</span>}
      </div>
      <Button variant="secondary" size="sm" onClick={onView}>View Poll</Button>
    </div>
  );
}

function pollPicture(emoji: string | undefined, percent: number | undefined): ReactNode {
  if (emoji) return <Emoji value={emoji} className="size-[22px]" />;
  if (percent !== undefined) return null;
  return <svg width={24} height={24} viewBox="0 0 24 24" className="text-dc-interactive-text" aria-hidden><path fill="currentColor" fillRule="evenodd" d={NO_VOTES_ICON} /></svg>;
}
