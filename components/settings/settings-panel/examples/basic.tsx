import { SettingsCategory } from '#components/settings-category';
import { SettingsPanel } from '#components/settings-panel';
import { SettingsRow } from '#components/settings-row';
import { Switch } from '#components/switch';
import { UnsavedChangesBar } from '#components/unsaved-changes-bar';

export default function SettingsPanelBasic() {
  return (
    <div className="flex h-[560px] w-[640px] min-w-[520px]">
      <SettingsPanel title="Notifications" unsavedChanges={<UnsavedChangesBar />}>
        <SettingsCategory title="Badges">
          <SettingsRow label="Enable Unread Message Badge" description="Shows a red badge on the app icon when you have unread messages."><Switch defaultChecked /></SettingsRow>
        </SettingsCategory>
        <SettingsCategory title="Email">
          <SettingsRow label="Communication Emails"><Switch defaultChecked /></SettingsRow>
          <SettingsRow label="Social Emails"><Switch defaultChecked /></SettingsRow>
        </SettingsCategory>
      </SettingsPanel>
    </div>
  );
}
