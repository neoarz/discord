import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Avatar } from '#components/avatar';
import { Button } from '#components/button';
import { ServerIcon } from '#components/server-icon';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { UserPanelButton } from '#components/user-panel';

const STATUSES = {
  connected: { label: 'Voice Connected', className: 'text-dc-text-feedback-positive' },
  'video-connected': { label: 'Video Connected', className: 'text-dc-text-feedback-positive' },
  connecting: { label: 'RTC Connecting', className: 'text-dc-text-feedback-warning' },
  starting: { label: 'Connecting', className: 'text-dc-text-feedback-warning' },
  authenticating: { label: 'Authenticating', className: 'text-dc-text-feedback-warning' },
  waiting: { label: 'Waiting for Voice Server', className: 'text-dc-text-feedback-warning' },
  'checking-route': { label: 'Checking Route', className: 'text-dc-text-feedback-warning' },
  'dtls-connecting': { label: 'DTLS Connecting', className: 'text-dc-text-feedback-warning' },
  'rtc-disconnected': { label: 'RTC Disconnected', className: 'text-dc-text-feedback-critical' },
  'no-route': { label: 'No Route', className: 'text-dc-text-feedback-critical' },
  disconnected: { label: 'Disconnected', className: 'text-dc-text-feedback-critical' },
} as const;

const QUALITIES = {
  unknown: { icon: 'connection-unknown', className: 'bg-dc-background-mod-muted text-dc-interactive-icon' },
  fine: { icon: 'connection-fine', className: 'bg-dc-background-feedback-mod-positive' },
  average: { icon: 'connection-average', className: 'bg-dc-background-feedback-mod-warning' },
  bad: { icon: 'connection-bad', className: 'bg-dc-background-feedback-mod-critical' },
} as const satisfies Record<string, { icon: IconName; className: string }>;

const KRISP_STOPPED = 'We disabled noise suppression to improve performance.';

export type VoicePanelStatus = keyof typeof STATUSES;
export type VoicePanelQuality = keyof typeof QUALITIES;

export interface VoicePanelProps extends ComponentProps<'section'> {
  /** The voice channel under the status, or the person or group of a call in direct messages. */
  channelName: string;
  /** The server, written after the channel. Leave it out for a call in direct messages. */
  serverName?: string;
  /** How far the connection is. It sets the text and its color. */
  status?: VoicePanelStatus;
  /** The strength of the signal, drawn only while `status` is `connected` or `video-connected`. */
  quality?: VoicePanelQuality;
  /** Milliseconds to the voice server, in the tooltip of the signal. Not shown when `quality` is `unknown`. */
  ping?: number;
  /** Shows the Krisp button, on or off. Leave it out to hide the button. `stopped` is for when Krisp needed too much of the computer: the button is off, with a tooltip that says so and stays open. */
  noiseSuppression?: boolean | 'stopped';
  /** You are on a stage. The last button then says "Disconnect Quietly". */
  stage?: boolean;
  /** Shows the music button, on or off. It needs `stage`. */
  musicMuted?: boolean;
  /** Called by the music button. */
  onToggleMusic?: () => void;
  /** The name of another device that is in the call. The panel then shows only the channel and a button to move the call here. */
  deviceName?: string;
  /** The picture of the server or person. Only drawn with `deviceName`. */
  image?: string;
  /** Called by the green button that moves the call to this device. It needs `deviceName`. */
  onTransfer?: () => void;
  /** Called by the signal and by the status text. */
  onDetails?: () => void;
  /** Called by the name of the channel. Discord opens it. */
  onChannel?: () => void;
  /** Called by the Krisp button. */
  onNoiseSuppression?: () => void;
  /** Called by the button with the phone. */
  onDisconnect?: () => void;
}

/** Goes into `above` of a UserPanel. Children are VoicePanelActions. */
export function VoicePanel({ channelName, serverName, status = 'connected', quality = 'fine', ping, noiseSuppression, stage, musicMuted, onToggleMusic, deviceName, image, onTransfer, onDetails, onChannel, onNoiseSuppression, onDisconnect, className, children, ...props }: VoicePanelProps) {
  const { label, className: statusClass } = STATUSES[status];
  const { icon, className: qualityClass } = QUALITIES[quality];
  const isConnected = status === 'connected' || status === 'video-connected';
  const details = status === 'video-connected' ? 'Video Details' : 'Voice Details';
  const panelClass = 'flex flex-col gap-2.5 rounded-t-[8px] border-b border-dc-border-muted p-3 font-dc';
  if (deviceName) {
    const channelIcon = stage ? 'stage' : 'voice-normal';
    return (
      <section aria-label="Voice" className={cn(panelClass, className)} {...props}>
        <div className="flex items-center gap-2 text-dc-icon-strong">
          {serverName ? <ServerIcon name={serverName} src={image} size={32} className="rounded-[8px]" /> : image ? <Avatar size={32} src={image} /> : <span className="grid size-8 place-items-center rounded-[8px] bg-dc-background-mod-normal"><Icon name={channelIcon} size={18} /></span>}
          <div className="min-w-0 flex-1 font-medium">
            <div className="flex items-center gap-1"><Icon name={channelIcon} size={16} className="shrink-0" /><span className="truncate text-[16px]/[20px] text-dc-text-strong">{channelName}</span></div>
            <div className="truncate text-[12px]/[16px] text-dc-text-feedback-positive">Connected on {deviceName}</div>
          </div>
          <Button size="sm" variant="success" icon="experimental-screen-transfer" label="Transfer to This Device" onClick={onTransfer} />
        </div>
      </section>
    );
  }
  const signal = (
    <button type="button" aria-label={details} className={cn('dc-focus-ring mt-1.5 mr-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-dc-text-muted shadow-[inset_0_0_0_1px_var(--dc-border-muted)]', qualityClass)} onClick={onDetails}>
      <Icon name={icon} size={18} />
    </button>
  );
  return (
    <section aria-label="Voice" className={cn(panelClass, 'pt-1.5', className)} {...props}>
      <div className="flex items-center">
        <div className="flex min-w-0 flex-1 items-start">
          {isConnected && (ping === undefined || quality === 'unknown' ? signal : <Tooltip label={`${ping} ms`}>{signal}</Tooltip>)}
          <div className="-mt-px min-w-0 overflow-hidden pb-px">
            <button type="button" aria-label={details} className={cn('group/status dc-focus-ring block max-w-full cursor-pointer rounded-[4px] text-left text-[16px]/[20px] font-medium', statusClass)} onClick={onDetails}>
              <span className="relative block overflow-hidden whitespace-nowrap">
                <span className="block pt-1 transition-[opacity,translate] duration-220 ease-[ease] group-hover/status:-translate-y-[107%] group-hover/status:opacity-0 motion-reduce:transition-none">{label}</span>
                <span className="absolute inset-0 translate-y-[107%] pt-1 opacity-0 transition-[opacity,translate] duration-220 ease-[ease] group-hover/status:translate-y-0 group-hover/status:opacity-100 motion-reduce:transition-none">{details}</span>
              </span>
            </button>
            <button type="button" className="dc-focus-ring block max-w-full cursor-pointer truncate rounded-[4px] text-left text-[12px]/[16px] font-medium text-dc-text-subtle hover:underline" onClick={onChannel}>{serverName ? `${channelName} / ${serverName}` : channelName}</button>
          </div>
        </div>
        <div className="flex shrink-0 gap-1 pt-1">
          {noiseSuppression === 'stopped' && <Tooltip label={KRISP_STOPPED} open><span><UserPanelButton icon="waveform-slash" label={KRISP_STOPPED} disabled /></span></Tooltip>}
          {typeof noiseSuppression === 'boolean' && <UserPanelButton icon={noiseSuppression ? 'waveform' : 'waveform-slash'} label="Noise Suppression powered by Krisp" onClick={onNoiseSuppression} />}
          {stage && musicMuted !== undefined && <UserPanelButton icon={musicMuted ? 'music-slash' : 'music'} label={musicMuted ? 'Unmute Music' : 'Mute Music'} onClick={onToggleMusic} />}
          <UserPanelButton icon="phone-hang-up" label={stage ? 'Disconnect Quietly' : 'Disconnect'} onClick={onDisconnect} />
        </div>
      </div>
      {children}
    </section>
  );
}

export function VoicePanelActions({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('grid auto-cols-fr grid-flow-col gap-2', className)} {...props} />;
}

export interface VoicePanelActionProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The picture on the button. */
  icon: IconName;
  /** The tooltip and accessible name. Say what a click does, such as "Turn On Camera". */
  label: string;
  /** Turns the button green, while your camera or screen is on. */
  selected?: boolean;
  /** What the button opens is open, such as the soundboard. Draws a lighter background. */
  open?: boolean;
  /** Draws a blurple dot on the icon, for something new. */
  unread?: boolean;
  /** A short text beside the icon, when a call has only two buttons. */
  text?: string;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
}

export function VoicePanelAction({ icon, label, selected, open, unread, text, hovered, className, ...props }: VoicePanelActionProps) {
  return (
    <Tooltip label={label}>
      <button
        type="button"
        aria-label={label}
        aria-pressed={open ?? selected}
        data-discord-hovered={hovered || undefined}
        className={cn(
          'dc-focus-ring flex h-8 w-full cursor-pointer items-center justify-center rounded-[8px] border transition-colors duration-100 ease-in-out disabled:cursor-not-allowed disabled:opacity-30',
          selected
            ? 'border-dc-opacity-green-12 bg-dc-opacity-green-12 text-dc-green-new-30 dc-hover:bg-dc-opacity-green-24 active:bg-dc-opacity-green-36'
            : 'border-dc-border-muted bg-dc-control-secondary-background text-dc-control-secondary-text dc-hover:bg-dc-control-secondary-background-hover',
          open && 'bg-dc-background-mod-strong text-dc-interactive-text-active dc-hover:bg-dc-background-mod-strong',
          className,
        )}
        {...props}
      >
        <span className="relative flex">
          <Icon name={icon} size={20} className={cn(unread && 'mask-[radial-gradient(circle_at_17px_17px,transparent_5px,#000_5.5px)]')} />
          {unread && <span className="absolute right-0 bottom-0 size-1.5 rounded-full bg-dc-blurple-50" />}
        </span>
        {text && <span className="ml-2 text-[14px]/[18px] font-medium">{text}</span>}
      </button>
    </Tooltip>
  );
}
