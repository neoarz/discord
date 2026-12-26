import { CallControls, CallControlsButton, CallControlsSection } from '#components/call-controls';
import { ContextMenu, ContextMenuItem } from '#components/context-menu';

const MENU = <ContextMenu><ContextMenuItem>Voice Settings</ContextMenuItem></ContextMenu>;

export default function CallControlsBasic() {
  return (
    <div className="grid w-[456px] justify-items-center gap-4 bg-black p-4">
      <CallControls aria-label="Call controls">
        <CallControlsSection>
          <CallControlsButton icon="microphone" label="Mute" menu={MENU} />
          <CallControlsButton icon="video" label="Turn On Camera" menu={MENU} />
        </CallControlsSection>
        <CallControlsSection>
          <CallControlsButton icon="screen-arrow" label="Share Your Screen" />
          <CallControlsButton icon="activities-plus" label="Start An Activity" />
          <CallControlsButton icon="soundboard" label="Open Soundboard" />
          <CallControlsButton icon="more-horizontal" label="More Options" />
        </CallControlsSection>
        <CallControlsButton icon="phone-hang-up" label="Disconnect" variant="disconnect" wide />
      </CallControls>
      <CallControls aria-label="Call controls while muted">
        <CallControlsSection>
          <CallControlsButton icon="microphone-slash" label="Unmute" variant="danger" menu={MENU} />
          <CallControlsButton icon="video" label="Turn Off Camera" variant="success" menu={MENU} />
        </CallControlsSection>
        <CallControlsSection>
          <CallControlsButton icon="screen-arrow" label="Share Your Screen" variant="success" />
          <CallControlsButton icon="activities-plus" label="Start An Activity" hovered />
          <CallControlsButton icon="soundboard" label="Open Soundboard" disabled />
          <CallControlsButton icon="more-horizontal" label="More Options" />
        </CallControlsSection>
        <CallControlsButton icon="phone-hang-up" label="Disconnect" variant="disconnect" wide hovered />
      </CallControls>
    </div>
  );
}
