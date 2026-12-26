import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';
import { KeyCombo } from '#components/key-combo';

export default function ContextMenuDetails() {
  return (
    <div className="w-[300px] p-6">
      <ContextMenu className="w-[252px]">
        <ContextMenuItem avatar="/avatars/neo.webp">neo</ContextMenuItem>
        <ContextMenuItem emoji="🎮">Game Night</ContextMenuItem>
        <ContextMenuItem status="dnd">Do Not Disturb</ContextMenuItem>
        <ContextMenuItem iconStart="settings" submenu>Voice Settings</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem subtext="Until I turn it back on" hovered submenu>Mute Channel</ContextMenuItem>
        <ContextMenuItem hint={<KeyCombo shortcut="mod+k" />}>Search</ContextMenuItem>
        <ContextMenuItem badge="New">Create Clip</ContextMenuItem>
        <ContextMenuItem icon="user-plus" disabled>Invite to Server</ContextMenuItem>
      </ContextMenu>
    </div>
  );
}
