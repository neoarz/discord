import type { User } from '#components/avatar';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { ServerIcon } from '#components/server-icon';
import { SystemMessageVoiceInviteCard } from '#components/system-message';
import { InviteBox, InviteTarget, InviteText } from './invite-box';
import { InviteServerBadge, type InviteServer } from './invite-server';

export interface InviteVoiceDetails {
  /** The people currently in voice, starting with whoever sent the invite if present. */
  readonly participants: readonly User[];
  /** The sender is one of the people in voice. */
  readonly authorInVoice?: boolean;
  /** You sent the invite. */
  readonly own?: boolean;
  /** You are already in this channel. The button says Open. */
  readonly connected?: boolean;
  /** Shows moving dots while joining. */
  readonly loading?: boolean;
  /** Turns off the main action. */
  readonly disabled?: boolean;
  /** Opens the channel from the breadcrumb without joining voice. */
  readonly onOpenChannel?: () => void;
  /** Called with the person clicked in the list that opens from the number. */
  readonly onUserClick?: (user: User) => void;
}

export interface InviteChannelProps extends InviteServer {
  /** The name of the channel. */
  channelName: string;
  /** The kind of channel. It picks the icon and the words of the button, Join Voice or Join Stage. */
  type?: 'voice' | 'stage';
  /** Shows the invitation heading above the compact channel card. */
  invite?: boolean;
  /** You sent the invite. */
  own?: boolean;
  /** The server picture above the invitation heading. */
  splash?: string;
  /** Shows moving dots while joining. */
  loading?: boolean;
  /** The name of the server the channel is in. */
  serverName: string;
  /** The URL of the picture of the server. Without it, the initials are drawn. */
  serverIcon?: string;
  /** Called by the button or the title of the compact link. */
  onJoin?: () => void;
  /** Details for a resolved voice invite in a visible channel. Leave out for the compact link. */
  voice?: InviteVoiceDetails;
  /** Classes for the card. */
  className?: string;
}

export function InviteChannel({ channelName, type = 'voice', invite, own, splash, loading, serverName, serverIcon, badge, boosts, voice, onJoin, className }: InviteChannelProps) {
  if (voice && type === 'voice') return <VoiceInvite own={own} loading={loading} {...voice} serverName={serverName} channelName={channelName} onJoin={onJoin} className={className} />;
  const heading = invite || own || splash ? `${own ? 'You sent an invite' : "You've been invited"} to join a ${type} channel` : undefined;
  const title = <span className="flex items-center font-normal"><Icon name={type === 'stage' ? 'stage' : 'voice-normal'} size={20} className="shrink-0 text-dc-text-muted" /><span className="ml-1 truncate font-semibold">{channelName}</span></span>;
  return (
    <InviteBox strong title={heading} splash={splash} className={className}>
      <div className="flex max-w-full flex-[1000_0_auto] items-center gap-4">
        <ServerIcon name={serverName} src={serverIcon} size={50} className="shrink-0 rounded-[15px]" />
        <InviteText title={<InviteTarget onClick={onJoin}>{title}</InviteTarget>}><span className="flex items-center gap-1 overflow-hidden">in {serverName}<InviteServerBadge badge={badge} boosts={boosts} /></span></InviteText>
      </div>
      <div className="flex-1"><Button variant="success" size="md" fullWidth loading={loading} onClick={onJoin}>{type === 'stage' ? 'Join Stage' : 'Join Voice'}</Button></div>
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
  /** You belong to the server. Its picture and the title then open an active stream. */
  joined?: boolean;
  /** Called by Watch or the main voice action. */
  onWatch?: () => void;
  /** Details for a resolved voice invite in a visible channel. Leave out for the compact link. */
  voice?: InviteVoiceDetails;
  /** Classes for the card. */
  className?: string;
}

export function InviteStream({ userName, state = 'live', own, serverName, serverIcon, channelName, joined, loading, voice, onWatch, className }: InviteStreamProps) {
  if (voice && channelName) return <VoiceInvite own={own} loading={loading} {...voice} serverName={serverName} channelName={channelName} onJoin={onWatch} className={className} />;
  const isOver = state === 'ended';
  const openStream = !isOver && (joined ?? (state === 'watching' || own)) ? onWatch : undefined;
  const title = own ? (isOver ? 'You were live' : 'You are live!') : `${userName} ${isOver ? 'was live' : 'is live!'}`;
  return (
    <InviteBox strong title="Invite to watch stream" className={className}>
      <div className="flex max-w-full flex-[1000_0_auto] items-center gap-4">
        <InviteTarget label={serverName} onClick={openStream}><ServerIcon name={serverName} src={serverIcon} size={50} className="shrink-0 rounded-[15px]" /></InviteTarget>
        <InviteText title={<InviteTarget onClick={openStream}>{title}</InviteTarget>}>
          {channelName ? <span className="flex items-center"><Icon name="voice-normal" size={20} className="shrink-0 text-dc-text-muted" /><span className="ml-1 truncate">{channelName}</span></span> : `in ${serverName}`}
        </InviteText>
      </div>
      <Button variant={state === 'watching' ? 'secondary' : 'success'} size="md" disabled={state !== 'live'} loading={loading} onClick={onWatch}>{STREAM_BUTTONS[state]}</Button>
    </InviteBox>
  );
}

function VoiceInvite({ participants, authorInVoice, connected, onOpenChannel, onJoin, className, ...props }: InviteVoiceDetails & Pick<InviteChannelProps, 'serverName' | 'channelName' | 'onJoin' | 'className'>) {
  return (
    <div className={className}>
      <SystemMessageVoiceInviteCard {...props} users={participants} authorAbsent={!authorInVoice} joined={connected} onAction={(action) => (action === 'channel' ? onOpenChannel : onJoin)?.()} />
    </div>
  );
}
