import { RoleList, type RoleListRole } from '#components/role-list';

const roles: readonly RoleListRole[] = [
  { name: 'Host', color: '#e74c3c' },
  { name: 'Moderator', color: '#3498db', iconUrl: '/images/emoji/duck.png' },
  { name: 'Sunset', color: ['#ff7a59', '#ffcf5c'] },
  { name: 'Verified Player', color: '#2ecc71', icon: 'link' },
  { name: 'Early Bird' },
  { name: 'Game Night Regular With a Very Long Role Name', color: '#9b59b6' },
];

export default function RoleListBasic() {
  return (
    <div className="w-[300px] py-4 grid gap-5 px-4">
      <RoleList roles={roles} maxLines={2} />
      <RoleList roles={roles} maxLines={2} defaultOpen />
      <RoleList roles={roles.slice(0, 3)} editable />
      <RoleList roles={[]} editable />
    </div>
  );
}
