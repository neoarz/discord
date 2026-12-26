import { SettingsRow } from '#components/settings-row';

export default function SettingsRowText() {
  return (
    <div className="flex w-[640px] flex-col gap-2 p-3">
      <SettingsRow type="button" label="Use data to make Discord work" description="We need to store and process some data in order to provide you the basic Discord service, such as your messages, what servers you’re in, and your Direct Messages." />
      <SettingsRow type="button" icon="game-controller" label="Minecraft" description="Last played 2 days ago" value="Connected" />
    </div>
  );
}
