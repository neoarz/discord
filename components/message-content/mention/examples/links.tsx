import { Mention } from '#components/mention';

export default function MentionLinks() {
  return (
    <div className="flex w-[360px] flex-col items-start gap-2 p-6">
      <Mention type="channel" name="general" message />
      <Mention type="channel" name="weekend plans" channelType="thread" message />
      <Mention type="channel" name="rules" server={{ name: 'Game Night' }} />
      <Mention type="channel" name="news" channelType="announcements" server={{ name: 'Discord', iconUrl: '/avatars/0.png' }} />
    </div>
  );
}
