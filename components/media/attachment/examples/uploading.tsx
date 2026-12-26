import { Attachment } from '#components/attachment';
import { Message } from '#components/message';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };

export default function AttachmentUploading() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={sam} time="11:36 AM">
        <Attachment name="holiday.zip" fileSize="18 MB" progress={64} />
        <Attachment name="notes.txt" fileSize="2 KB" progress={100} />
        <Attachment name="Uploading 3 Files" fileSize="0 B" preparing={{ done: 1, total: 3 }} />
        <Attachment name="trip.mov" fileSize="0 B" failed />
      </Message>
    </div>
  );
}
