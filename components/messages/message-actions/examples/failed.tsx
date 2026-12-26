import { Message } from '#components/message';
import { MessageAction, MessageActions } from '#components/message-actions';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function MessageActionsFailed() {
  return (
    <div className="w-[560px] pt-12 pb-4">
      <Message
        user={sam}
        time="11:36 AM"
        content="is anyone else offline?"
        state="failed"
        hovered
        actions={
          <MessageActions>
            <MessageAction label="Retry" icon="retry" hovered />
            <MessageAction label="Delete" icon="trash" />
          </MessageActions>
        }
      />
    </div>
  );
}
