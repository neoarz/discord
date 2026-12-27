import { ContextMenu, ContextMenuControl, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';
import { Slider } from '#components/slider';

const ROLES = [
  { name: 'Moderator', color: '#e67e22' },
  { name: 'Host', color: '#3498db' },
  { name: 'Artist', color: ['#eb459e', '#5865f2'] },
];

export default function ContextMenuSubmenu() {
  return (
    <div className="h-[380px] w-[460px] p-6">
      <ContextMenu className="w-[212px]">
        <ContextMenuItem>Profile</ContextMenuItem>
        <ContextMenuItem>Message</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuControl label="User Volume"><Slider defaultValue={70} formatValue={(value) => `${value}%`} /></ContextMenuControl>
        <ContextMenuItem type="checkbox">Mute</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem hovered submenu={ROLES.map(({ name, color }) => <ContextMenuItem key={name} type="checkbox" roleColor={color} defaultChecked={name === 'Host'}>{name}</ContextMenuItem>)}>
          Roles
        </ContextMenuItem>
      </ContextMenu>
    </div>
  );
}
