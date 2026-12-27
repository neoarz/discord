import type { ReactNode } from 'react';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { SystemMessageLink } from './system-message-link';
import nitroTrialImage from '#assets/nitro-trial.svg';

export interface SystemMessageNitroCardProps {
  /** The text, such as why Nitro would help here. */
  children: ReactNode;
  /** Called by "Get Nitro". */
  onGetNitro?: () => void;
}

export function SystemMessageNitroCard({ children, onGetNitro }: SystemMessageNitroCardProps) {
  return (
    <div data-discord-system-message="" data-discord-group="" className="relative mt-[17px] rounded-r-[4px] py-0.5 pr-6 pl-[72px] bg-linear-to-r from-dc-premium-tier-2-purple-for-gradients/8 to-dc-premium-tier-2-pink-for-gradients/8 before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-linear-to-t before:from-dc-premium-tier-2-purple-for-gradients before:via-dc-premium-tier-2-purple-for-gradients-2 before:to-dc-premium-tier-2-pink-for-gradients hover:from-dc-premium-tier-2-purple-for-gradients/20 hover:to-dc-premium-tier-2-pink-for-gradients/20 [[data-discord-system-message]+&]:mt-0">
      <span className="absolute inset-y-0 left-0 flex w-[72px] items-center justify-center text-dc-premium-nitro-pink-light"><Icon name="bell" size={24} /></span>
      <div className="w-fit pt-3">
        <div className="flex rounded-[8px] bg-dc-background-mod-normal p-4 text-[14px]/[18px] font-medium text-dc-text dc-light:bg-dc-background-base-low">
          <div>
            {children}
            <div className="mt-0.5 flex items-center gap-1 text-[12px]/[16px] text-dc-premium-nitro-pink-light"><Icon name="nitro-wheel" size={16} />Powered by Nitro</div>
          </div>
          <div className="ml-6 pt-0.5">
            <button
              type="button"
              className="dc-focus-ring flex h-8 cursor-pointer items-center rounded-[8px] bg-linear-to-r from-dc-premium-tier-2-purple-for-gradients via-dc-premium-tier-2-purple-for-gradients-2 to-dc-premium-tier-2-pink-for-gradients px-4 whitespace-nowrap text-white"
              onClick={onGetNitro}
            >
              <Icon name="nitro-wheel" size={24} className="h-4" />
              Get Nitro
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export type SystemMessageTrialAction = 'learn-more' | 'select-friends' | 'start-trial';

export interface SystemMessageTrialCardProps {
  /** The other person: your friend who sent the trial, or the one you sent it to. */
  userName: string;
  /** You sent the trial. */
  own?: boolean;
  /** The trial can no longer be started. */
  expired?: boolean;
  /** The friend you sent it to has Nitro already. Needs `own`. */
  hasNitro?: boolean;
  /** The text after "Start Trial", such as `Expires in 2 days`. */
  expires?: string;
  /** Called when you click the link or the button. */
  onAction?: (action: SystemMessageTrialAction) => void;
}

export function SystemMessageTrialCard({ userName, own, expired, hasNitro, expires, onAction }: SystemMessageTrialCardProps) {
  const { title, description } = trialText(userName, own, expired, hasNitro);
  return (
    <div data-discord-system-message="" data-discord-group="" className="relative mt-[17px] rounded-r-[4px] py-0.5 pr-6 pl-[72px] text-[16px]/[20px] font-medium text-dc-text-strong hover:bg-dc-message-background-hover [[data-discord-system-message]+&]:mt-0">
      <div className="relative border-l-2 border-dc-icon-strong px-4 py-3">
        <span className="absolute right-full flex h-[1lh] w-[72px] items-center justify-center text-dc-icon-strong"><Icon name="nitro-wheel" size={24} /></span>
        {own ? `You sent ${userName} a Nitro Trial` : (
          <>{userName} sent you a Nitro Trial. <SystemMessageLink onClick={() => onAction?.('learn-more')}>Learn more</SystemMessageLink></>
        )}
        <div className="mt-4 flex h-[256px] w-[628px] max-w-full items-center gap-6 rounded-[16px] bg-dc-background-mod-subtle px-6 py-7">
          <img className="h-[84px] w-36 shrink-0" src={nitroTrialImage} alt="" />
          <div className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="text-[16px]/[22px] font-semibold">{title}</div>
              <div className="text-dc-text-subtle">{description}</div>
            </div>
            <div className="flex items-center gap-6">
              {own
                ? <Button onClick={() => onAction?.('select-friends')}>Select Friends</Button>
                : <Button variant="expressive" icon="nitro-wheel" disabled={expired} onClick={() => onAction?.('start-trial')}>Start Trial</Button>}
              {!own && expires && <span className="text-dc-text-subtle">{expires}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function trialText(userName: string, own = false, expired = false, hasNitro = false): { title: string; description: string } {
  if (own && hasNitro) return { title: `${userName} already has Nitro`, description: 'Pick someone new and share the 2-week Nitro trial with them instead. Learn more' };
  if (own) return { title: 'Your Nitro Trial was delivered', description: `Thanks to you, ${userName} will get to enjoy Nitro. You’re on a roll, how about sending another?` };
  if (expired) return { title: 'This Nitro Trial is expired', description: `Don't give up hope. Hit up ${userName} and see if they'll resend it to you. Maybe say please?` };
  return { title: 'Surprise, 2 weeks of Nitro is now yours', description: `Wow, you have a great friend! ${userName} just sent you a 2-week Nitro Trial. Isn't friendship just beautiful?` };
}
