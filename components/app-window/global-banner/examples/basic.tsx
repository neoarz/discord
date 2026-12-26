import { Button } from '#components/button';
import { GlobalBanner } from '#components/global-banner';

export default function GlobalBannerBasic() {
  return (
    <div className="grid w-[700px] gap-3">
      <GlobalBanner actions={<Button variant="overlay-primary" size="sm">Disable</Button>} onClose={() => {}}>Streamer Mode is enabled. Usernames have been truncated.</GlobalBanner>
      <GlobalBanner variant="warning" actions={<Button variant="overlay-primary" size="sm">Reconnect</Button>} onClose={() => {}}>Your voice has been disconnected because you connected at another location.</GlobalBanner>
      <GlobalBanner variant="danger" actions={<Button variant="overlay-primary" size="sm">Set Keybind</Button>}>Push-to-talk is enabled, but no keybind is set.</GlobalBanner>
      <GlobalBanner variant="success" actions={<Button variant="overlay-primary" size="sm">Reconnect</Button>} onClose={() => {}}>You were in a voice channel last time you left Discord.</GlobalBanner>
      <GlobalBanner variant="success" icon="stage" actions={<><Button variant="overlay-primary" size="sm">Accept</Button><Button variant="overlay-secondary" size="sm">Decline</Button></>} onClose={() => {}}>You have been invited to speak.</GlobalBanner>
    </div>
  );
}
