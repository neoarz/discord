import { Button } from '#components/button';
import { ChatBoxNotice, ChatBoxRequestNotice, ChatBoxTimeoutCard, ChatBoxTimeoutNotice } from '#components/chat-box';
import accountLimitedImage from '#assets/account-limited.svg';

export default function ChatBoxBlocked() {
  return (
    <div className="w-[700px] py-4">
      <ChatBoxTimeoutCard className="mb-4 ml-4" server="Game Night" />
      <ChatBoxTimeoutNotice remaining="00h 09m 12s" />
      <ChatBoxNotice
        icon="chat-x"
        title="Your per-server profile contains words that are not allowed in Game Night"
        description="Please update your username to start chatting in this community."
      >
        <Button variant="primary" size="sm">Update Username</Button>
      </ChatBoxNotice>
      <ChatBoxNotice title="Your account has limited access" description="You can't start new direct messages right now." image={accountLimitedImage} />
      <ChatBoxRequestNotice />
    </div>
  );
}
