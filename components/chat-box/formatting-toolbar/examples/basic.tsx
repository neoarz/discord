import { ChatBox } from '#components/chat-box';
import { FormattingToolbar } from '#components/formatting-toolbar';

export default function FormattingToolbarBasic() {
  return (
    <div className="w-[560px] py-4">
      <FormattingToolbar className="mb-1 ml-8" selected={['bold']} />
      <ChatBox><strong className="bg-[#3390ff] text-white">game night</strong> at 8</ChatBox>
      <FormattingToolbar type="inline" className="mx-2" />
    </div>
  );
}
