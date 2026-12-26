import { Message } from '#components/message';
import { MessageAction, MessageActions, MessageActionSeparator } from '#components/message-actions';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function MessageActionsHover() {
  return (
    <div className="w-[560px] pt-12 pb-4">
      <Message
        user={neo}
        time="11:31 AM"
        content="hey, how do i get the event pings?"
        hovered
        actions={
          <MessageActions
            shiftActions={
              <>
                <MessageAction label="Copy Link" icon="link" />
                <MessageAction label="Mark Unread" icon="chat-mark-unread" />
                <MessageAction label="Bookmark Message" icon="bookmark-outline" />
                <MessageAction label="Create Thread" icon="thread" />
                <MessageAction label="Add Reaction" icon="reaction" />
                <MessageAction label="Reply" icon="arrow-angle-left-up" />
                <MessageAction label="Forward" icon="arrow-angle-right-up" />
                <MessageAction label="Delete" icon="trash" variant="danger" />
              </>
            }
          >
            <MessageAction label=":thumbsup:" hint="Click to react" emoji="👍" />
            <MessageAction label=":fire:" hint="Click to react" emoji="🔥" />
            <MessageAction label=":sob:" hint="Click to react" emoji="😭" />
            <MessageActionSeparator />
            <MessageAction label="Add Reaction" icon="reaction" />
            <MessageAction label="Reply" icon="arrow-angle-left-up" hovered />
            <MessageAction label="Forward" icon="arrow-angle-right-up" />
            <MessageAction label="More" icon="more-horizontal" />
          </MessageActions>
        }
      />
    </div>
  );
}
