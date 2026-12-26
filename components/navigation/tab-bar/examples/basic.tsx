import { TabBar } from '#components/tab-bar';

const PROFILES = [
  { value: 'user', label: 'User Profile' },
  { value: 'server', label: 'Server Profiles' },
  { value: 'widget', label: 'Widgets', disabled: true },
];

const DETAILS = [
  { value: 'info', label: 'Event Info' },
  { value: 'interested', label: '24 Interested' },
  { value: 'members', label: 'Members', count: 12 },
];

export default function TabBarBasic() {
  return (
    <div className="grid w-[432px] gap-8">
      <TabBar aria-label="Profiles" tabs={PROFILES} />
      <TabBar aria-label="Profiles" color="brand" tabs={PROFILES} />
      <TabBar aria-label="Profiles" variant="pill" tabs={PROFILES} />
      <TabBar aria-label="Options" variant="rail" tabs={DETAILS} />
    </div>
  );
}
