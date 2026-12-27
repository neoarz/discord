import { Toast } from '#components/toast';

export default function ToastBasic() {
  return (
    <div className="w-[340px] py-4 grid justify-items-center gap-4 px-4">
      <Toast variant="success">Link Copied!</Toast>
      <Toast variant="danger">Failed to send message</Toast>
      <Toast avatar="/avatars/neo.webp">Switched to neo</Toast>
      <Toast server={{ name: 'Game Night', iconUrl: '/images/servers/game-night.webp' }}>You joined Game Night</Toast>
      <Toast image="/images/emoji/capybara.png">Emoji added</Toast>
      <Toast icon="arrow-angle-right-up" iconColor="var(--dc-icon-feedback-positive)">Message forwarded!</Toast>
      <Toast>Everyone in this channel can hear you when you turn your microphone on</Toast>
    </div>
  );
}
