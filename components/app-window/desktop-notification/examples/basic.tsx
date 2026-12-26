import { DesktopNotification } from '#components/desktop-notification';

export default function DesktopNotificationBasic() {
  return (
    <div className="grid w-91 justify-items-center gap-6 py-4">
      <DesktopNotification title="neo (#general, Chat)" avatar="/avatars/neo.png">hey, how do i get the event pings?</DesktopNotification>
      <DesktopNotification title="bored" avatar="/avatars/bored.png" time="16m ago">Your repost is live. Thirty people have already seen it, and two of them asked for more.</DesktopNotification>
      <DesktopNotification platform="windows" title="neo (#general, Chat)" avatar="/avatars/neo.png">hey, how do i get the event pings?</DesktopNotification>
    </div>
  );
}
