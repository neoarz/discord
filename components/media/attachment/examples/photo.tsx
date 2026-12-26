import { AttachmentImage } from '#components/attachment';
import { Message } from '#components/message';

const neo = { name: 'neo', avatar: '/avatars/neo.png' };

export default function AttachmentPhoto() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={neo} time="11:39 AM">
        <AttachmentImage src="/images/media/lagoon.png" width={400} alt="A tent beside a lagoon" showAlt actions={['edit', 'delete']} hovered />
      </Message>
    </div>
  );
}
