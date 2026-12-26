import { Button } from '#components/button';
import { Select } from '#components/select';
import { SettingsRow } from '#components/settings-row';
import { Switch } from '#components/switch';

const ROLE_COLORS = [{ label: 'In names' }, { label: 'Next to names' }, { label: "Don't show role colors" }];

export default function SettingsRowBasic() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow label="Always underline links" description="Make links stand out more."><Switch defaultChecked /></SettingsRow>
      <SettingsRow type="select" label="Role Colors" description="Choose how you would like role colors to be displayed."><Select options={ROLE_COLORS} defaultValue="In names" /></SettingsRow>
      <SettingsRow type="button" label="Username" value="neo"><Button variant="secondary" size="md">Edit</Button></SettingsRow>
      <SettingsRow type="link" label="Logged-in Devices" value="2 devices" />
    </div>
  );
}
