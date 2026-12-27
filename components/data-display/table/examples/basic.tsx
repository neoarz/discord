import { Avatar } from '#components/avatar';
import { Checkbox } from '#components/checkbox';
import { RolePill } from '#components/role-pill';
import { Table, TableCell, TableHead, TableHeading, TableRow } from '#components/table';

const MEMBERS = [
  { name: 'neo', username: 'neoarz', avatar: '/avatars/neo.webp', since: '2 years ago', role: 'Host', color: '#e67e22' },
  { name: 'sam', username: 'sam_i_am', avatar: '/avatars/1.png', since: '8 months ago', role: 'Player', color: '#3498db' },
  { name: 'alex', username: 'alex.b', avatar: '/avatars/2.png', since: '3 days ago', role: 'Player', color: '#3498db' },
];

export default function TableBasic() {
  return (
    <div className="w-[560px] py-4 px-4">
      <Table>
        <TableHead>
          <TableHeading className="w-9"><Checkbox aria-label="Select everyone" /></TableHeading>
          <TableHeading>Name</TableHeading>
          <TableHeading sorted="ascending" filterable>Member Since</TableHeading>
          <TableHeading filterable>Roles</TableHeading>
        </TableHead>
        <tbody>
          {MEMBERS.map(({ name, username, avatar, since, role, color }, index) => (
            <TableRow key={name} selected={index === 0} hovered={index === 1} open={index === 2}>
              <TableCell><Checkbox aria-label={name} defaultChecked={index === 0} /></TableCell>
              <TableCell>
                <span className="grid grid-cols-[auto_1fr] gap-x-2">
                  <Avatar src={avatar} className="row-span-2 self-center" />
                  <span>{name}</span>
                  <span className="text-[16px]/[16px]"><span className="text-[12px]/[16px] font-normal">{username}</span></span>
                </span>
              </TableCell>
              <TableCell className="text-dc-text-brand">{since}</TableCell>
              <TableCell><RolePill tinted color={color} className="h-6 w-fit">{role}</RolePill></TableCell>
            </TableRow>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
