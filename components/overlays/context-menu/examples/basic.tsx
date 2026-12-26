import { ContextMenu, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';

export default function ContextMenuBasic() {
  return (
    <div className="w-[240px] grid gap-4 p-6">
      <ContextMenu>
        <ContextMenuItem submenu hovered>Add Reaction</ContextMenuItem>
        <ContextMenuItem icon="thread">Create Thread</ContextMenuItem>
        <ContextMenuItem icon="pin">Pin Message</ContextMenuItem>
        <ContextMenuItem submenu>Apps</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">Delete Message</ContextMenuItem>
      </ContextMenu>
    </div>
  );
}
