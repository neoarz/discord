import { Button } from '#components/button';
import { SettingsCategory } from '#components/settings-category';
import { SettingsPanel } from '#components/settings-panel';

export default function SettingsPanelNested() {
  return (
    <div className="w-[640px]">
      <SettingsPanel title="Multi-Factor Authentication" path={['Account']}>
        <SettingsCategory
          title="Security Keys"
          description="Use your fingerprint, face, screenlock, or security key when logging in."
          actions={<Button size="md" variant="primary" icon="plus-small">Add Security Key</Button>}
        />
      </SettingsPanel>
    </div>
  );
}
