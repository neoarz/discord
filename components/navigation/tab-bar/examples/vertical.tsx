import { TabBar } from '#components/tab-bar';

const SECTIONS = [
  { type: 'header', label: 'Game Night' },
  { value: 'profile', label: 'Server Profile' },
  { value: 'engagement', label: 'Engagement' },
  { value: 'tag', label: 'Server Tag', trailing: 'Off' },
  { type: 'separator' },
  { type: 'header', label: 'People' },
  { value: 'members', label: 'Members', icon: 'group' },
  { value: 'roles', label: 'Roles', icon: 'shield-user', disabled: true },
  { type: 'separator' },
  { value: 'delete', label: 'Delete Server', icon: 'trash', variant: 'danger', onClick: () => {} },
] as const;

export default function TabBarVertical() {
  return (
    <div className="w-[228px]">
      <TabBar aria-label="Server Settings" orientation="vertical" tabs={SECTIONS} defaultValue="engagement" />
    </div>
  );
}
