import type { ReactNode } from 'react';
import { Button } from '#components/button';
import { ContextMenu } from '#components/context-menu';
import { Popout } from '#components/popout';

export interface AppOverflowMenuProps {
  /** The actions: ContextMenuItems, or ContextMenuGroups with a heading. */
  children: ReactNode;
  /** Keeps the menu open, for screenshots. */
  open?: boolean;
  /** Called with `true` when the menu opens and with `false` when it closes. */
  onOpenChange?: (open: boolean) => void;
  /** Classes for the button. */
  className?: string;
}

export function AppOverflowMenu({ children, open, onOpenChange, className }: AppOverflowMenuProps) {
  return (
    <Popout side="bottom" open={open} onOpenChange={onOpenChange} content={<ContextMenu aria-label="Additional Actions">{children}</ContextMenu>}>
      <Button variant="secondary" size="sm" icon="more-horizontal" aria-label="Additional Actions" aria-haspopup="menu" className={className} />
    </Popout>
  );
}
