import { RadioGroup } from '#components/radio-group';
import { SettingsRow } from '#components/settings-row';

const DENSITIES = [{ value: 'compact', label: 'Compact' }, { value: 'default', label: 'Default' }, { value: 'spacious', label: 'Spacious' }];
const STICKERS = [
  { value: 'always', label: 'Always animate' },
  { value: 'interaction', label: 'Animate on interaction', description: 'On the desktop client, stickers will animate on hover or focus. On mobile clients, stickers will animate on long-press.' },
  { value: 'never', label: 'Never animate' },
];

export default function SettingsRowRadioGroup() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow type="field" label="UI Density" description="Adjust the space between server, channel, and member lists."><RadioGroup options={DENSITIES} defaultValue="default" /></SettingsRow>
      <SettingsRow type="field" label="Play sticker animations"><RadioGroup options={STICKERS} defaultValue="always" /></SettingsRow>
      <SettingsRow type="field" label="UI Density" disabled><RadioGroup options={DENSITIES} defaultValue="default" /></SettingsRow>
    </div>
  );
}
