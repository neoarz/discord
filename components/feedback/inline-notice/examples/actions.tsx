import { Button } from '#components/button';
import { InlineNotice } from '#components/inline-notice';

export default function InlineNoticeActions() {
  return (
    <div className="w-[520px] py-4 grid gap-4 px-4">
      <InlineNotice variant="warning" title="Two-factor authentication is off" actions={<Button variant="secondary" size="sm">Turn On</Button>}>
        Moderators need it to change this server.
      </InlineNotice>
      <InlineNotice title="Before you continue" onClose={() => {}} actions={<Button variant="secondary" size="sm">Learn More</Button>}>
        The following will be removed:
        <ul>
          <li>All messages in #general</li>
          <li>3 invites</li>
        </ul>
      </InlineNotice>
    </div>
  );
}
