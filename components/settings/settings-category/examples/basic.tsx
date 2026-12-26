import { Button } from '#components/button';
import { InlineNotice } from '#components/inline-notice';
import { SettingsCategory, SettingsCategoryRelated } from '#components/settings-category';
import { SettingsRow } from '#components/settings-row';
import { Switch } from '#components/switch';

export default function SettingsCategoryBasic() {
  return (
    <div className="w-[640px] p-3">
      <SettingsCategory
        title="Theme"
        description="Adjust the color of the interface for better visibility."
        badge="Beta"
        actions={<Button variant="secondary" size="md">Preview Theme</Button>}
        notice={<InlineNotice>Discord is using your computer’s contrast theme.</InlineNotice>}
      >
        <SettingsRow label="Sync theme across my devices"><Switch defaultChecked /></SettingsRow>
        <SettingsCategoryRelated>
          <SettingsRow type="link" icon="accessibility" label="Accessibility" description="Change saturation of colors, enable high-contrast mode, and more" />
        </SettingsCategoryRelated>
      </SettingsCategory>
    </div>
  );
}
