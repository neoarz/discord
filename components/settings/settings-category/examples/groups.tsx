import { SettingsCategory, SettingsCategoryCard, SettingsCategoryFieldSet, SettingsCategoryList, SettingsCategorySplit } from '#components/settings-category';
import { SettingsRow, SettingsRowTextButton } from '#components/settings-row';
import { Slider } from '#components/slider';
import { Switch } from '#components/switch';

const SOUNDS = ['Deafen', 'Undeafen', 'Mute', 'Unmute', 'Camera On', 'Camera Off'];

const percent = (value: number) => `${value}%`;

export default function SettingsCategoryGroups() {
  return (
    <div className="w-[640px] p-3">
      <SettingsCategory title="Groups">
        <SettingsCategoryFieldSet title="Notify me when..." compact>
          <SettingsRow label="Friends come online"><Switch /></SettingsRow>
          <SettingsRow label="Friends update their profile"><Switch defaultChecked /></SettingsRow>
        </SettingsCategoryFieldSet>
        <SettingsCategoryFieldSet title="Allow Friend Requests from..." description="Control who can send you friend requests.">
          <SettingsRow label="Everyone"><Switch /></SettingsRow>
          <SettingsRow label="Server members"><Switch defaultChecked /></SettingsRow>
        </SettingsCategoryFieldSet>
        <SettingsCategorySplit>
          <SettingsRow type="field" label="Microphone Volume"><Slider defaultValue={80} formatValue={percent} /></SettingsRow>
          <SettingsRow type="field" label="Speaker Volume"><Slider defaultValue={100} max={200} formatValue={percent} /></SettingsRow>
        </SettingsCategorySplit>
        <SettingsCategoryList visibleCount={2} description="Mute, Unmute, Camera On, and more">
          {SOUNDS.map((sound) => (
            <SettingsRow key={sound} label={sound} description={<SettingsRowTextButton>Preview Sound</SettingsRowTextButton>}><Switch defaultChecked /></SettingsRow>
          ))}
        </SettingsCategoryList>
        <SettingsCategoryCard header={<SettingsRow label="Enable Clipping"><Switch defaultChecked /></SettingsRow>}>
          <SettingsRow label="Clipped Reminders"><Switch defaultChecked /></SettingsRow>
        </SettingsCategoryCard>
      </SettingsCategory>
    </div>
  );
}
