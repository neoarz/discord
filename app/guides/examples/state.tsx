import { Message } from '#components/message';
import { MessageAction, MessageActions } from '#components/message-actions';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function GuideState() {
  return (
    <div className="w-[520px] pt-4 pb-4">
      <Message
        user={neo}
        time="11:31 AM"
        content="when is game night?"
        hovered
        actions={
          <MessageActions>
            <MessageAction icon="reaction" label="Add Reaction" />
            <MessageAction icon="arrow-angle-left-up" label="Reply" />
            <MessageAction icon="more-horizontal" label="More" />
          </MessageActions>
        }
      />
    </div>
  );
}
