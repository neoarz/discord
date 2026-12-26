import { Attachment } from '#components/attachment';
import { Message } from '#components/message';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };

export default function AttachmentFile() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} time="11:39 AM" content="here are the notes">
        <Attachment name="notes.txt" fileSize="2.04 KB" />
        <Attachment name="holiday.zip" fileSize="18 MB" actions={['edit', 'delete', 'download']} hovered />
      </Message>
    </div>
  );
}
