import { MessagePreview } from '#components/message-preview';

export default function MessagePreviewBasic() {
  return (
    <div className="w-[300px] flex flex-col gap-3 p-4">
      <MessagePreview userName="neo" content="Are we still playing on **Friday**? I can bring snacks" />
      <MessagePreview userName="sam" content="It ends with ||the dragon|| 🎉" />
      <MessagePreview userName="alex" content="1 image" icon="image" />
      <MessagePreview userName="sam" content="Sent a voice message" />
      <MessagePreview variant="positive" icon="phone-call" content="Ongoing Call" />
      <MessagePreview icon="phone-hang-up" content="Missed Call" />
    </div>
  );
}
