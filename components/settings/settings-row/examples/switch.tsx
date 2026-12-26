import { InlineNotice } from '#components/inline-notice';
import { SettingsRow, SettingsRowTextButton } from '#components/settings-row';
import { Switch } from '#components/switch';

export default function SettingsRowSwitch() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow label="Show emoji reactions"><Switch defaultChecked /></SettingsRow>
      <SettingsRow label="Show user avatars"><Switch /></SettingsRow>
      <SettingsRow label="Enable High Contrast Mode" description="Enhance visibility with bold colors and sharp contrast." badge="New"><Switch /></SettingsRow>
      <SettingsRow label="Show Favorites server" description="Use the Favorites server to keep track of your most important channels. [Learn more](https://support.discord.com)" badge="Beta"><Switch defaultChecked /></SettingsRow>
      <SettingsRow label="New Message in the channel I’m currently reading" description={<SettingsRowTextButton>Preview Sound</SettingsRowTextButton>} disabled><Switch /></SettingsRow>
      <SettingsRow label="New Message" disabled notice={<InlineNotice variant="warning">This is disabled by Focus Mode</InlineNotice>}><Switch /></SettingsRow>
    </div>
  );
}
