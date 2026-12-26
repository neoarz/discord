import { cn } from '#utils';
import { Icon } from '#components/icon';
import appImage from '#assets/server-start/app.svg';
import boostImage from '#assets/server-start/boost.svg';
import downloadImage from '#assets/server-start/download.svg';
import inviteImage from '#assets/server-start/invite.svg';
import messageImage from '#assets/server-start/message.svg';
import personalizeImage from '#assets/server-start/personalize.svg';

const STEPS = {
  invite: 'Invite your friends',
  personalize: 'Personalize your server with an icon',
  message: 'Send your first message',
  download: 'Download the Discord App',
  app: 'Add your first app',
  boost: 'Unlock perks for everyone with Boosts',
} as const;

const STEP_IMAGES = {
  app: appImage,
  boost: boostImage,
  download: downloadImage,
  invite: inviteImage,
  message: messageImage,
  personalize: personalizeImage,
} as const;

const SENTENCES = {
  owner: 'This is your brand new, shiny server.',
  member: 'This is a brand new, shiny server.',
  old: 'This is the beginning of this server.',
} as const;

export type ChatServerStep = keyof typeof STEPS;

export interface ChatServerStartProps {
  /** The name of the server, in the large heading. */
  serverName: string;
  /** The first sentence: for the `owner` of a new server, for a `member` of one, or for an `old` server. */
  type?: keyof typeof SENTENCES;
  /** What is left to do, from top to bottom. Without steps there are only the heading and the sentence. */
  steps?: readonly ChatServerStep[];
  /** The steps that are done. They get a green check in place of the arrow. */
  completed?: readonly ChatServerStep[];
  /** Called with the step that was clicked, or with `guide` for the link in the sentence. */
  onStepClick?: (step: ChatServerStep | 'guide') => void;
  /** Classes for the outer box. */
  className?: string;
}

/** The first thing in the first channel of a new server. Use it in place of a ChatStart. */
export function ChatServerStart({ serverName, type = 'owner', steps = [], completed = [], onStepClick, className }: ChatServerStartProps) {
  return (
    <div className={cn('flex flex-col items-center px-4 pt-4 font-dc text-[14px]/[18px] font-(--dc-weight-body) text-dc-text', className)}>
      <div className="flex max-w-[400px] flex-col items-center">
        <h3 className="text-center text-[32px]/[40px] font-medium text-dc-text-strong"><span className="block">Welcome to</span><span className="block">{serverName}</span></h3>
        <p className={cn('mt-2 text-center', steps.length > 0 && 'mb-3')}>
          {SENTENCES[type]}
          {steps.length > 0 && <>{' Here are some steps to help you get started. For more, check out our '}<button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={() => onStepClick?.('guide')}>Getting Started guide</button>.</>}
        </p>
        {steps.map((step) => {
          const isDone = completed.includes(step);
          return (
            <button key={step} type="button" className="dc-focus-ring mt-2 flex cursor-pointer items-center self-stretch rounded-[8px] border border-dc-border-subtle bg-dc-background-mod-muted p-4 text-start transition-[background-color] duration-200 hover:bg-dc-background-mod-subtle" onClick={() => onStepClick?.(step)}>
              <img className={cn('size-6 shrink-0', isDone && 'opacity-60')} src={STEP_IMAGES[step]} alt="" />
              <span className={cn('mr-4 ml-3 grow font-semibold text-dc-text-strong', isDone && 'opacity-60')}>{STEPS[step]}</span>
              {isDone
                ? <Icon name="checkmark-large" size={24} className="box-border shrink-0 rounded-full bg-dc-status-positive p-1 text-white opacity-60" />
                : <Icon name="chevron-small-right" size={24} className="shrink-0 text-dc-icon-muted" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
