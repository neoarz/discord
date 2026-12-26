import { Button } from '#components/button';
import { GlobalBanner } from '#components/global-banner';

export default function GlobalBannerPromotions() {
  return (
    <div className="grid w-[700px] gap-3">
      <GlobalBanner variant="promotion" icon="spotify-neutral" actions={<Button variant="expressive" size="sm">Connect</Button>} onClose={() => {}}>Connect your Spotify account to display your music in your status!</GlobalBanner>
      <GlobalBanner variant="nitro" icon="nitro-wheel" actions={<Button variant="expressive" size="sm">Complete Checkout</Button>} onClose={() => {}}>Heads up! You’re a few clicks away from unlocking Nitro.</GlobalBanner>
      <GlobalBanner variant="promotion" title="Game Night" image="/images/servers/game-night.webp" actions={<Button variant="expressive" size="sm">Check it out</Button>} onClose={() => {}}>Enhance your Discord experience!</GlobalBanner>
    </div>
  );
}
