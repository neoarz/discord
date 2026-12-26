import { SettingsCategory, SettingsCategoryFieldSet } from '#components/settings-category';
import { SettingsModal, type SettingsModalSection } from '#components/settings-modal';
import { SettingsPanel } from '#components/settings-panel';
import { SettingsRow } from '#components/settings-row';
import { Switch } from '#components/switch';

const SECTIONS: readonly SettingsModalSection[] = [
  {
    title: 'General',
    showTitle: false,
    items: [
      { label: 'Account', icon: 'user' },
      { label: 'Data & Privacy', icon: 'shield-lock' },
      { label: 'Notifications', icon: 'bell' },
    ],
  },
  {
    title: 'Experience',
    items: [
      { label: 'Voice & Video', icon: 'microphone' },
      { label: 'Appearance', icon: 'paint-palette', subItems: ['Theme', 'Messages', 'Chat Box'] },
      { label: 'Accessibility', icon: 'accessibility' },
    ],
  },
  {
    title: 'Other',
    showTitle: false,
    items: [{ label: 'Log Out', icon: 'door-exit', variant: 'danger' }],
  },
];

export default function SettingsModalBasic() {
  return (
    <div className="w-[640px] shrink-0">
      <SettingsModal user={{ name: 'neo', avatar: '/avatars/neo.webp' }} sections={SECTIONS} selected="Appearance" defaultSubItem="Messages" className="h-[680px]">
        <SettingsPanel title="Appearance">
          <SettingsCategory title="Messages">
            <SettingsCategoryFieldSet title="Show images, videos, and lolcats...">
              <SettingsRow label="When posted as links to chat"><Switch defaultChecked /></SettingsRow>
              <SettingsRow label="When uploaded directly to Discord"><Switch defaultChecked /></SettingsRow>
            </SettingsCategoryFieldSet>
            <SettingsRow label="Show embeds and link previews"><Switch defaultChecked /></SettingsRow>
            <SettingsRow label="Show emoji reactions"><Switch defaultChecked /></SettingsRow>
          </SettingsCategory>
          <SettingsCategory title="Chat Box">
            <SettingsRow label="Preview emoji, mentions, and markdown syntax as you type"><Switch defaultChecked /></SettingsRow>
          </SettingsCategory>
        </SettingsPanel>
      </SettingsModal>
    </div>
  );
}
