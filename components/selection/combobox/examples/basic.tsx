import { Combobox } from '#components/combobox';

const CHANNELS = [
  { label: 'general', icon: 'text' },
  { label: 'game-night', icon: 'text' },
  { label: 'announcements', icon: 'announcements' },
  { label: 'Lounge', icon: 'voice-normal' },
] as const;

export default function ComboboxBasic() {
  return (
    <div className="w-[640px] grid grid-cols-2 items-start gap-6 p-6">
      <Combobox options={CHANNELS} placeholder="Select a channel" />
      <Combobox options={CHANNELS} defaultValue="general" clearable />
      <Combobox options={CHANNELS} defaultValue={['general', 'Lounge']} defaultQuery="g" multiple wrapTags open />
      <Combobox options={CHANNELS} defaultQuery="chess" open />
    </div>
  );
}
