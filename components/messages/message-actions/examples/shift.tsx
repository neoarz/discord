import { Message } from '#components/message';
import { MessageAction, MessageActions } from '#components/message-actions';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function MessageActionsShift() {
  return (
    <div className="w-[560px] pt-12 pb-4">
      <Message
        user={neo}
        time="11:31 AM"
        content="hold shift to see every action"
        hovered
        actions={
          <MessageActions>
            <MessageAction label="Copy Message ID" icon="id" />
            <MessageAction label="Copy Link" icon="link" />
            <MessageAction label="Mark Unread" icon="chat-mark-unread" />
            <MessageAction label="Bookmark Message" icon="bookmark-outline" />
            <MessageAction label="Pin Message" icon="pin" />
            <MessageAction label="Create Thread" icon="thread" />
            <MessageAction label="Reply" icon="arrow-angle-left-up" />
            <MessageAction label="Add Reaction" icon="reaction" />
            <MessageAction label="Edit" icon="pencil" hovered />
            <MessageAction label="Forward" icon="arrow-angle-right-up" />
            <MessageAction label="Delete" icon="trash" variant="danger" />
          </MessageActions>
        }
      />
    </div>
  );
}
