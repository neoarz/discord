import { Message } from '#components/message';
import { MessageAction, MessageActions, MessageActionSeparator } from '#components/message-actions';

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
            <MessageAction emoji={'\u{1F4AF}'} label=":100:" hint="Click to react" />
            <MessageAction emoji={'\u{1F606}'} label=":laughing:" hint="Click to react" />
            <MessageAction emoji={'\u{1F496}'} label=":sparkling_heart:" hint="Click to react" />
            <MessageActionSeparator />
            <MessageAction icon="reaction" label="Add Reaction" />
            <MessageAction icon="arrow-angle-left-up" label="Reply" />
            <MessageAction icon="arrow-angle-right-up" label="Forward" />
            <MessageAction icon="more-horizontal" label="More" />
          </MessageActions>
        }
      />
    </div>
  );
}
