import { Children, Fragment, cloneElement, isValidElement, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '#components/button';
import { ContextMenu, ContextMenuGroup, ContextMenuItem, type ContextMenuItemProps } from '#components/context-menu';
import { Popout, usePopoutClose } from '#components/popout';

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
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const isOpen = open ?? expanded;

  function change(next: boolean) {
    setExpanded(next);
    onOpenChange?.(next);
  }

  return (
    <Popout side="bottom" animation="fade" open={open} onOpenChange={change} content={<Actions id={id}>{children}</Actions>}>
      <Button variant="secondary" size="sm" icon="more-horizontal" aria-label="Additional Actions" aria-haspopup="menu" aria-expanded={isOpen} aria-controls={isOpen ? id : undefined} className={className} />
    </Popout>
  );
}

function hasPendingAction(children: ReactNode): boolean {
  return Children.toArray(children).some((child) => {
    if (!isValidElement<ContextMenuItemProps>(child)) return false;
    if (child.type === ContextMenuGroup || child.type === Fragment) return hasPendingAction(child.props.children);
    return child.type === ContextMenuItem && child.props.loading;
  });
}

function blockActions(children: ReactNode): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement<ContextMenuItemProps>(child)) return child;
    if (child.type === ContextMenuGroup || child.type === Fragment) return cloneElement(child, {}, blockActions(child.props.children));
    if (child.type !== ContextMenuItem || child.props.icon === 'link-external-small') return child;
    return cloneElement(child, { keepOpen: true, onClick: undefined });
  });
}

function Actions({ id, children }: { id: string; children: ReactNode }) {
  const close = usePopoutClose();
  const pending = hasPendingAction(children);
  const wasPending = useRef(false);
  useLayoutEffect(() => {
    if (wasPending.current && !pending) close?.();
    wasPending.current = pending;
  }, [pending, close]);
  return <ContextMenu id={id} aria-label="Additional Actions">{pending ? blockActions(children) : children}</ContextMenu>;
}
