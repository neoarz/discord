import { Button } from '#components/button';
import { InlineNotice } from '#components/inline-notice';

export default function InlineNoticeStreamerMode() {
  return (
    <div className="w-[360px] py-4 px-4">
      <InlineNotice title="Streamer Mode is on" actions={<Button variant="secondary" size="sm">Turn Off</Button>}>Invite links are hidden. Stay safe, friend.</InlineNotice>
    </div>
  );
}
