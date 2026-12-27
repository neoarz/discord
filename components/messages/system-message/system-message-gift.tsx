import type { User } from '#components/avatar';
import { Button } from '#components/button';
import { Icon } from '#components/icon';

export interface SystemMessageGiftCardProps {
  /** The friend. Only their picture is shown. */
  user: User;
  /** The URL of your picture, small over the corner of theirs. */
  avatar: string;
  /** How many years you have been friends. */
  years: number;
  /** Called when you click a button. */
  onAction?: (action: 'gif' | 'gift') => void;
}

export function SystemMessageGiftCard({ user, avatar, years, onAction }: SystemMessageGiftCardProps) {
  return (
    <div data-discord-system-message="" data-discord-group="" className="relative mt-[17px] rounded-r-[4px] py-0.5 pr-6 pl-[72px] text-[16px]/[20px] text-dc-text hover:bg-dc-message-background-hover [[data-discord-system-message]+&]:mt-0">
      <span className="absolute inset-y-0 left-0 flex w-[72px] items-center justify-center text-dc-background-brand"><Icon name="bell" size={24} /></span>
      <div className="min-w-[460px] py-0.5">
        <div className="mt-4 mb-2 flex max-h-[166px] items-center overflow-hidden rounded-[12px] border border-dc-border-subtle bg-dc-background-mod-muted">
          <div className="m-4 flex min-w-0 flex-1 items-center">
            <span className="relative shrink-0">
              <img className="size-14 rounded-full object-cover [mask:radial-gradient(circle_at_46px_47px,transparent_14px,#000_14.5px)]" src={user.avatar} alt="" />
              <img className="absolute -right-0.5 -bottom-[3px] size-6 rounded-full object-cover" src={avatar} alt="" />
            </span>
            <div className="ml-3 flex min-w-0 flex-col pt-1.5">
              <span className="line-clamp-3 font-medium text-dc-text-strong">Celebrate your friendship anniversary!</span>
              <span className="flex items-center gap-1 font-(--dc-weight-body) text-dc-text-subtle">
                <Icon name="friends" size={16} className="shrink-0 text-dc-interactive-icon" />
                <span className="truncate opacity-80">{years}-year anniversary</span>
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-4 pr-4">
            <Button variant="secondary" size="sm" onClick={() => onAction?.('gif')}>Send GIF</Button>
            <Button size="sm" variant="expressive" icon="gift" onClick={() => onAction?.('gift')}>Send Gift</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
