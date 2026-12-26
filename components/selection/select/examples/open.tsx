import { Select } from '#components/select';

const DURATIONS = [{ label: '1 hour' }, { label: '8 hours' }, { label: '24 hours' }, { label: '3 days', disabled: true }];

const MEMBERS = [
  { label: 'neo', avatar: '/avatars/neo.webp', trailing: 'Owner', group: 'Online' },
  { label: 'sam', avatar: '/avatars/1.png', group: 'Online' },
  { label: 'alex', avatar: '/avatars/2.png', description: 'Runs the game nights', group: 'Offline' },
];

export default function SelectOpen() {
  return (
    <div className="w-[640px] grid grid-cols-2 items-start gap-6 p-6">
      <Select options={DURATIONS} defaultValue="8 hours" open />
      <Select options={MEMBERS} defaultValue={['neo']} multiple open />
    </div>
  );
}
