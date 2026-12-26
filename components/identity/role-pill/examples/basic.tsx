import { RolePill } from '#components/role-pill';

export default function RolePillBasic() {
  return (
    <div className="w-[320px] py-4 flex flex-wrap gap-1 px-4">
      <RolePill color="#e67e22">Host</RolePill>
      <RolePill color={['#ff4cd2', '#5865f2']} iconUrl="/images/emoji/crane.png">Champion</RolePill>
      <RolePill color="#3498db" icon="link">Verified Player</RolePill>
      <RolePill color="#2ecc71" onRemove={() => {}}>Player</RolePill>
      <RolePill>Guest</RolePill>
      <RolePill tinted color="#e67e22" iconUrl="/images/emoji/crane.png">Champion</RolePill>
      <RolePill tinted color="#2ecc71" onRemove={() => {}}>Player</RolePill>
    </div>
  );
}
