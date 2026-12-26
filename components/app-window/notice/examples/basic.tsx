import { Notice, NoticeButton } from '#components/notice';

export default function NoticeBasic() {
  return (
    <div className="grid w-[700px] gap-3">
      <Notice actions={<NoticeButton>Reconnect</NoticeButton>} onClose={() => {}}>You were in a voice channel last time you left Discord.</Notice>
      <Notice variant="info" actions={<NoticeButton>Learn More</NoticeButton>} onClose={() => {}}>Video is currently disabled in your region due to a Brazilian government order.</Notice>
      <Notice variant="warning" actions={<NoticeButton>Reconnect</NoticeButton>} onClose={() => {}}>Your voice has been disconnected because you connected at another location.</Notice>
      <Notice variant="danger" actions={<NoticeButton>Set Keybind</NoticeButton>}>Push-to-talk is enabled, but no keybind is set.</Notice>
      <Notice variant="neutral" actions={<NoticeButton>Edit Security Actions</NoticeButton>} onClose={() => {}}>Unusual activity detected in Game Night</Notice>
      <Notice variant="brand" actions={<NoticeButton>Give feedback</NoticeButton>} onClose={() => {}}>How is ignoring users on Discord working for you?</Notice>
    </div>
  );
}
