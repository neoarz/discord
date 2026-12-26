import { Notice, NoticeButton } from '#components/notice';

export default function NoticePromotions() {
  return (
    <div className="grid w-[700px] gap-3">
      <Notice variant="streamer-mode" actions={<NoticeButton>Disable</NoticeButton>} onClose={() => {}}>Streamer Mode is enabled. Usernames have been truncated.</Notice>
      <Notice variant="spotify" icon="spotify-neutral" actions={<NoticeButton>Connect</NoticeButton>} onClose={() => {}}>Connect your Spotify account to display your music in your status!</Notice>
      <Notice variant="nitro" actions={<NoticeButton>Complete Checkout</NoticeButton>} onClose={() => {}}>Heads up! You’re a few clicks away from unlocking Nitro.</Notice>
      <Notice variant="nitro-classic" icon="nitro-wheel" actions={<NoticeButton hovered>Check it out</NoticeButton>} onClose={() => {}}>Enhance your Discord experience!</Notice>
      <Notice variant="nitro-basic" icon="nitro-wheel" actions={<><NoticeButton>Check it out</NoticeButton><NoticeButton variant="link">Learn more</NoticeButton></>} onClose={() => {}}>Enhance your Discord experience!</Notice>
    </div>
  );
}
