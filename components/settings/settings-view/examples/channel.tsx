import { Field } from '#components/field';
import { Icon } from '#components/icon';
import { SettingsView, SettingsViewHeader, type SettingsViewProps } from '#components/settings-view';
import { TextInput } from '#components/text-input';

const TABS: SettingsViewProps['tabs'] = [
  { value: 'overview', label: 'Overview', icon: 'circle-information' },
  { value: 'permissions', label: 'Permissions', icon: 'text-lock' },
  { value: 'invites', label: 'Invites', icon: 'user-plus' },
  { value: 'integrations', label: 'Integrations', icon: 'puzzle-piece' },
  { type: 'separator' },
  { value: 'delete', label: 'Delete Channel', icon: 'trash', variant: 'danger' },
];

const TITLE = (
  <span className="flex min-w-0 items-baseline text-[14px]/[18px] font-medium">
    <Icon name="text" size={12} className="mr-1 shrink-0 self-center" />
    <span className="truncate">general</span>
    <span className="ml-1 truncate text-[12px]/[16px] font-semibold text-dc-text">Text Channels</span>
  </span>
);

export default function SettingsViewChannel() {
  return (
    <div className="h-[420px] w-[640px] shrink-0">
      <SettingsView title={TITLE} tabs={TABS} selected="overview">
        <SettingsViewHeader title="Overview" className="[&_h2]:font-medium" />
        <Field label="Channel Name"><TextInput defaultValue="general" /></Field>
      </SettingsView>
    </div>
  );
}
