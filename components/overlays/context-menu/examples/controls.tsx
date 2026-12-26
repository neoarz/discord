import { useState } from 'react';
import { ContextMenu, ContextMenuGroup, ContextMenuItem, ContextMenuSeparator } from '#components/context-menu';

const LEVELS = ['All Messages', 'Only @mentions', 'Nothing'];

export default function ContextMenuControls() {
  const [level, setLevel] = useState('Only @mentions');
  return (
    <div className="w-[280px] p-6">
      <ContextMenu>
        <ContextMenuGroup label="Notifications">
          {LEVELS.map((name) => <ContextMenuItem key={name} type="radio" checked={name === level} onClick={() => setLevel(name)}>{name}</ContextMenuItem>)}
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <ContextMenuItem type="checkbox" defaultChecked hovered>Hide Muted Channels</ContextMenuItem>
        <ContextMenuItem type="checkbox" subtext="Only for you">Show All Channels</ContextMenuItem>
        <ContextMenuItem type="switch" defaultChecked>Noise Suppression</ContextMenuItem>
        <ContextMenuItem type="switch">Automatically adjust how loud everyone else is</ContextMenuItem>
      </ContextMenu>
    </div>
  );
}
