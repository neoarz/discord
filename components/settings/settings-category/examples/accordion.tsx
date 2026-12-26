import { SettingsCategory, SettingsCategoryAccordion as Accordion } from '#components/settings-category';
import { SettingsRow } from '#components/settings-row';
import { Switch } from '#components/switch';

const TITLES = { title: 'Show Advanced Stream Settings', openTitle: 'Hide Advanced Stream Settings' };

export default function SettingsCategoryAccordion() {
  return (
    <div className="w-[640px] p-3">
      <SettingsCategory title="Streaming">
        <SettingsRow label="Show Stream Previews" description="Allows others to see a preview of your stream before they join."><Switch defaultChecked /></SettingsRow>
        <Accordion {...TITLES} description="Stream Attenuation and Screen Capture Source">{null}</Accordion>
        <Accordion {...TITLES} defaultOpen>
          <SettingsRow label="Stream Attenuation" description="Automatically reduce stream volume when people are talking."><Switch /></SettingsRow>
          <SettingsRow label="Screen Capture Source" description="Use operating system menus to select a screen capture source"><Switch defaultChecked /></SettingsRow>
        </Accordion>
      </SettingsCategory>
    </div>
  );
}
