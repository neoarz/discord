import { Select } from '#components/select';

const DEVICES = [
  { label: 'Default (Built-in Microphone)', icon: 'microphone' },
  { label: 'Studio Microphone', icon: 'microphone' },
] as const;

const ROLES = [{ label: 'Admin' }, { label: 'Moderator' }, { label: 'Player' }];

export default function SelectBasic() {
  return (
    <div className="w-[360px] grid gap-4 p-6">
      <Select options={ROLES} />
      <Select options={ROLES} defaultValue="Moderator" clearable />
      <Select options={DEVICES} defaultValue="Studio Microphone" />
      <Select options={ROLES} defaultValue={['Admin', 'Player']} multiple />
      <Select options={ROLES} defaultValue="Player" disabled />
      <Select options={ROLES} aria-invalid />
      <Select options={ROLES} defaultValue="Player" readOnly />
    </div>
  );
}
