import { Button } from '#components/button';
import { SettingsRow } from '#components/settings-row';

export default function SettingsRowButton() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow type="button" label="Password"><Button variant="secondary" size="md">Edit</Button></SettingsRow>
      <SettingsRow type="button" label="Email" value="*****@example.com"><Button variant="secondary" size="md">Edit</Button></SettingsRow>
      <SettingsRow type="button" label="Request all of my Data" description="Request a copy of your data."><Button variant="secondary" size="md" loading>Request Data</Button></SettingsRow>
      <SettingsRow type="button" label="Unsubscribe from all marketing emails"><Button size="md" variant="danger-secondary" disabled>Unsubscribe</Button></SettingsRow>
      <SettingsRow type="button" label="Close your account" description="Permanently close your account."><Button size="md" variant="danger">Delete Account</Button></SettingsRow>
      <SettingsRow type="button" label="Username" description="You need to verify your email or add a phone number to change your username." value="neo"><Button variant="secondary" size="md" disabled>Edit</Button></SettingsRow>
    </div>
  );
}
