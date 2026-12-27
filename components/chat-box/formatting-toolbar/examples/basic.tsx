import { ChatBox } from '#components/chat-box';
import { FormattingToolbar } from '#components/formatting-toolbar';

export default function FormattingToolbarBasic() {
  return (
    <div className="w-[584px] px-3 py-4">
      <FormattingToolbar className="-mb-1.5 ml-[61px] z-1" selected={['bold']} />
      <ChatBox>Ready for <strong className="bg-[#3390ff] text-white">game night</strong> at 8?</ChatBox>
      <FormattingToolbar type="inline" className="mx-2" />
    </div>
  );
}
