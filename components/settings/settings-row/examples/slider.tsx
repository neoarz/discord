import { SettingsRow } from '#components/settings-row';
import { Slider } from '#components/slider';

const pixels = (value: number) => `${value}px`;
const percent = (value: number) => `${value}%`;

export default function SettingsRowSlider() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow type="field" label="Text size in chat" description="Adjust the size of the chat font."><Slider min={12} max={24} snap markers={[12, 14, 15, 16, 18, 20, 24]} defaultMarker={16} defaultValue={16} formatMarker={pixels} /></SettingsRow>
      <SettingsRow type="field" label="Soundmoji Volume" description="Control how loud Soundmoji sounds are for you personally."><Slider defaultValue={70} formatValue={percent} /></SettingsRow>
      <SettingsRow type="field" label="Attenuation Strength" disabled><Slider defaultValue={30} formatValue={percent} /></SettingsRow>
    </div>
  );
}
