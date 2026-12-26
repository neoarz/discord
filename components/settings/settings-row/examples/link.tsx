import { SettingsRow } from '#components/settings-row';

export default function SettingsRowLink() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow type="link" label="Multi-Factor Authentication" value="Set up" />
      <SettingsRow type="link" label="Logged-in Devices" value="2 devices" hovered />
      <SettingsRow type="link" icon="circle-check" iconVariant="success" label="Account Standing" description="Your account is all good" />
      <SettingsRow type="link" icon="circle-error" iconVariant="danger" label="Account Standing" description="Your account is at risk" />
      <SettingsRow type="link" icon="accessibility" label="Accessibility" description="Change saturation of colors, enable high-contrast mode, and more" />
    </div>
  );
}
