import { ChatBox } from '#components/chat-box';
import { CommandForm, CommandFormBar } from '#components/command-form';
import { Mention } from '#components/mention';

export default function CommandFormBasic() {
  return (
    <div className="w-[640px] py-4">
      <ChatBox bars={<CommandFormBar title="/remind" description="Reminds someone about something later" />}>
        <CommandForm name="remind" remainingCount={3} />
      </ChatBox>
      <ChatBox bars={<CommandFormBar title="message" description="What to remind them about" />}>
        <CommandForm name="remind" options={[{ name: 'user', value: <Mention name="neo" /> }, { name: 'message', value: 'snacks', selected: true }]} remainingCount={1} />
      </ChatBox>
      <ChatBox bars={<CommandFormBar title="user" error="This option is required. Specify a value" />}>
        <CommandForm name="remind" options={[{ name: 'user', invalid: true }, { name: 'message', value: 'snacks' }]} remainingCount={1} />
      </ChatBox>
    </div>
  );
}
