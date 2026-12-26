import { Select } from '#components/select';
import { SettingsRow } from '#components/settings-row';

const REACTIONS = [{ label: 'All Messages' }, { label: 'Only Direct Messages' }, { label: 'Never' }];
const WIDGETS = [{ label: 'Voice' }, { label: 'Chat' }, { label: 'Notifications' }];

export default function SettingsRowSelect() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow type="select" label="Someone reacts to my messages"><Select options={REACTIONS} defaultValue="All Messages" /></SettingsRow>
      <SettingsRow type="select" label="Official Messages" description="Choose how official developer messages look on verified servers that support it."><Select options={[{ label: 'Default' }]} defaultValue="Default" /></SettingsRow>
      <SettingsRow type="select" label="Hide overlay widgets"><Select multiple options={WIDGETS} defaultValue={['Voice', 'Chat']} /></SettingsRow>
      <SettingsRow type="select" label="Someone reacts to my messages" disabled><Select options={REACTIONS} defaultValue="Never" /></SettingsRow>
    </div>
  );
}
