import { RadioGroup } from '#components/radio-group';

const NOTIFICATIONS = [
  { value: 'all', label: 'All Messages' },
  { value: 'mentions', label: 'Only @mentions' },
  { value: 'nothing', label: 'Nothing' },
];

const ACCESS = [
  { value: 'invite', label: 'Invite Only', description: 'People can join your server directly with an invite', icon: 'lock' },
  { value: 'apply', label: 'Apply to Join', description: 'People must submit an application and be approved to join', icon: 'envelope' },
  { value: 'discoverable', label: 'Discoverable', description: 'Anyone can join your server directly through Server Discovery', icon: 'globe-earth', disabled: true },
] as const;

export default function RadioGroupBasic() {
  return (
    <div className="w-[480px] grid gap-6 p-6">
      <RadioGroup aria-label="Notifications" options={NOTIFICATIONS} defaultValue="mentions" />
      <RadioGroup aria-label="Who can join" options={ACCESS} defaultValue="invite" />
    </div>
  );
}
