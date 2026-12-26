import { Chat } from '#components/chat';
import { ChatBox } from '#components/chat-box';
import { Message } from '#components/message';
import { UploadArea } from '#components/upload-area';

const NEO = { name: 'neo', avatar: '/avatars/neo.webp', color: '#e67e22' };
const SAM = { name: 'sam', avatar: '/avatars/1.png' };

export default function UploadAreaBasic() {
  return (
    <div className="relative w-[620px]">
      <Chat className="h-[380px]" chatBox={<ChatBox placeholder="Message #game-night" />}>
        <Message user={NEO} time="7:58 PM">Who has the map from last week?</Message>
        <Message user={SAM} time="7:59 PM">One second, I am sending it</Message>
      </Chat>
      <UploadArea destination="#game-night" />
    </div>
  );
}
