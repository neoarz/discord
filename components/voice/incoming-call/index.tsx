import { useEffect, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar } from '#components/avatar';
import { serverInitials } from '#components/server-icon';
import { Button } from '#components/button';
import { CallControlsButton } from '#components/call-controls';

const BOX_CLASS = 'box-border flex flex-col items-center rounded-[8px] bg-dc-background-surface-high p-4 font-dc shadow-[var(--dc-shadow-border),var(--dc-shadow-high)]';
const RING_CLASS = 'after:pointer-events-none after:absolute after:-inset-[3px] after:rounded-full after:border-[3px] after:border-dc-interactive-text-active motion-safe:after:animate-dc-incoming-call';

export interface IncomingCallProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The person or group that calls. For a call in a server, the channel. */
  name: string;
  /** The round picture. Without one, the initials of `serverName` or `name` are drawn. */
  avatar?: string;
  /** The server of the channel, written after the name. Leave it out for a call in direct messages. */
  serverName?: string;
  /** Set it to false when there is no camera. It hides the camera button and the preview button that `video` adds. */
  cameraAvailable?: boolean;
  /** Whether you may stream in this channel. When false you can still preview your camera. */
  canStream?: boolean;
  /** A ContextMenu to choose a camera, opened by an arrow beside the camera button. */
  cameraMenu?: ReactNode;
  /** Says that it is a video call, and adds a button to join with your camera and one to preview it. */
  video?: boolean;
  /** The URL of a picture of what your camera shows. The window gets wide and dark, with the picture behind everything. */
  preview?: string;
  /** Called by the red button, and by the Escape key anywhere on the page. */
  onDismiss?: () => void;
  /** Called by the green phone button, which joins without your camera. */
  onJoin?: () => void;
  /** Called by the green camera button, shown with `video`. */
  onJoinWithVideo?: () => void;
  /** Called by the button "Preview my camera". Set `preview` in it. */
  onPreview?: () => void;
}

export function IncomingCall({ name, avatar, serverName, cameraAvailable = true, canStream = true, cameraMenu, video, preview, onDismiss, onJoin, onJoinWithVideo, onPreview, className, ...props }: IncomingCallProps) {
  useEffect(() => {
    if (!onDismiss) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', dismiss);
    return () => window.removeEventListener('keydown', dismiss);
  }, [onDismiss]);

  const title = serverName ? `${name}, ${serverName}` : name;
  const canVideo = video && cameraAvailable;
  const pictureClass = cn(RING_CLASS, !preview && 'my-4');
  const picture = !avatar ? (
    <span className={cn('relative flex shrink-0 items-center justify-center rounded-full bg-dc-background-base-low text-[24px] text-dc-text', preview ? 'size-10' : 'size-20', pictureClass)}>
      <span className="truncate">{serverInitials(serverName ?? name)}</span>
    </span>
  ) : <Avatar src={avatar} size={preview ? 40 : 80} className={pictureClass} />;
  const status = video ? 'Incoming Video Call...' : 'Incoming Call...';
  const buttons = (
    <div className="flex gap-2">
      <CallControlsButton icon="x-small" label="Dismiss" variant="disconnect" wide onClick={onDismiss} />
      {canVideo && <CallControlsButton icon="video" menu={cameraMenu} disabled={!canStream} label={!canStream ? 'You can’t stream into this channel.' : serverName ? 'Connect to Video' : 'Join Video Call'} variant="join" wide onClick={onJoinWithVideo} />}
      <CallControlsButton icon="phone-call" label={serverName ? 'Connect' : 'Join Call'} variant="join" wide onClick={onJoin} />
    </div>
  );
  if (preview) {
    return (
      <div role="dialog" aria-label={status} data-discord-theme="dark" className={cn(BOX_CLASS, 'relative h-[267px] w-[475px] justify-end overflow-hidden', className)} {...props}>
        <span className="absolute inset-0 bg-dc-background-mod-normal after:absolute after:inset-0 after:bg-[linear-gradient(#18191c,transparent_84px,transparent_183px,#18191c)]">
          <img className="size-full object-cover" src={preview} alt="" />
        </span>
        <div className="absolute top-4 left-0 flex max-w-full items-center gap-4 pl-4 text-dc-text-strong">
          {picture}
          <div className="min-w-0">
            <h2 className="truncate text-[16px]/[20px] font-semibold">{title}</h2>
            <p className="truncate text-[14px]/[18px] text-dc-text">{status}</p>
          </div>
        </div>
        <div className="relative">{buttons}</div>
      </div>
    );
  }
  return (
    <div role="dialog" aria-label={status} className={cn(BOX_CLASS, 'w-max min-w-[232px] max-w-full text-center', canVideo ? 'min-h-[315px]' : 'min-h-[267px]', className)} {...props}>
      {picture}
      <h2 className="mb-0.5 max-w-full text-[20px]/[24px] font-semibold wrap-break-word text-dc-text-strong">{title}</h2>
      <p className="mb-6 text-[16px]/[20px] text-dc-text">{status}</p>
      {buttons}
      {canVideo && <Button variant="secondary" size="sm" className="mt-4" onClick={onPreview}>Preview my camera</Button>}
    </div>
  );
}
