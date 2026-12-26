import { CheckboxGroup } from '#components/checkbox-group';

const EVENTS = [
  { value: 'messages', label: 'Messages', description: 'When someone writes in a channel you follow', icon: 'chat' },
  { value: 'events', label: 'Events', description: 'When a game night starts', icon: 'calendar' },
  { value: 'voice', label: 'Voice', description: 'Needs a voice channel', icon: 'voice-normal', disabled: true },
] as const;

export default function CheckboxGroupBasic() {
  return (
    <div className="w-[400px] p-6">
      <CheckboxGroup aria-label="Notify me about" options={EVENTS} defaultValue={['messages']} />
    </div>
  );
}
