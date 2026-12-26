import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { ServerIcon } from '#components/server-icon';
import { InviteBox, InviteText } from './invite-box';
import { InviteServerBadge, type InviteServer } from './invite-server';

export interface InviteChannelProps extends InviteServer {
  /** The name of the channel. */
  channelName: string;
  /** The kind of channel. It picks the icon and the words of the button, Join Voice or Join Stage. */
  type?: 'voice' | 'stage';
  /** The name of the server the channel is in. */
  serverName: string;
  /** The URL of the picture of the server. Without it, the initials are drawn. */
  serverIcon?: string;
  /** Called by the button. */
  onJoin?: () => void;
  /** Classes for the card. */
  className?: string;
}

export function InviteChannel({ channelName, type = 'voice', serverName, serverIcon, badge, boosts, onJoin, className }: InviteChannelProps) {
  const title = <span className="flex items-center font-normal"><Icon name={type === 'stage' ? 'stage' : 'voice-normal'} size={20} className="shrink-0 text-dc-text-muted" /><span className="ml-1 truncate font-semibold">{channelName}</span></span>;
  return (
    <InviteBox strong className={className}>
      <div className="flex max-w-full flex-[1000_0_auto] items-center gap-4">
        <ServerIcon name={serverName} src={serverIcon} size={50} className="shrink-0 rounded-[15px]" />
        <InviteText title={title}><span className="flex items-center gap-1 overflow-hidden">in {serverName}<InviteServerBadge badge={badge} boosts={boosts} /></span></InviteText>
      </div>
      <div className="flex-1"><Button variant="success" size="md" fullWidth onClick={onJoin}>{type === 'stage' ? 'Join Stage' : 'Join Voice'}</Button></div>
    </InviteBox>
  );
}

const STREAM_BUTTONS = { live: 'Watch', watching: 'Watching', ended: 'Ended' } as const;

export interface InviteStreamProps {
  /** The name of the person who streams. */
  userName: string;
  /** `watching` is while you watch it already, and `ended` is for a stream that is over. Both turn the button off. */
  state?: keyof typeof STREAM_BUTTONS;
  /** It is your own stream, so it says `You are live!` */
  own?: boolean;
  /** The name of the server the stream is in. */
  serverName: string;
  /** The URL of the picture of the server. Without it, the initials are drawn. */
  serverIcon?: string;
  /** The voice channel of the stream. Discord writes it in place of the server when you look at that server. */
  channelName?: string;
  /** Shows moving dots in the button. */
  loading?: boolean;
  /** Called by the Watch button. */
  onWatch?: () => void;
  /** Classes for the card. */
  className?: string;
}

export function InviteStream({ userName, state = 'live', own, serverName, serverIcon, channelName, loading, onWatch, className }: InviteStreamProps) {
  const isOver = state === 'ended';
  const title = own ? (isOver ? 'You were live' : 'You are live!') : `${userName} ${isOver ? 'was live' : 'is live!'}`;
  return (
    <InviteBox strong title="Invite to watch stream" className={className}>
      <div className="flex max-w-full flex-[1000_0_auto] items-center gap-4">
        <ServerIcon name={serverName} src={serverIcon} size={50} className="shrink-0 rounded-[15px]" />
        <InviteText title={title}>
          {channelName ? <span className="flex items-center"><Icon name="voice-normal" size={20} className="shrink-0 text-dc-text-muted" /><span className="ml-1 truncate">{channelName}</span></span> : `in ${serverName}`}
        </InviteText>
      </div>
      <Button variant={state === 'watching' ? 'secondary' : 'success'} size="md" disabled={state !== 'live'} loading={loading} onClick={onWatch}>{STREAM_BUTTONS[state]}</Button>
    </InviteBox>
  );
}
