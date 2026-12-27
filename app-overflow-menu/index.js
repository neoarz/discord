'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { Children, Fragment, cloneElement, isValidElement, useId, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../button/index.js';
import { ContextMenu, ContextMenuGroup, ContextMenuItem } from '../context-menu/index.js';
import { Popout, usePopoutClose } from '../popout/index.js';
export function AppOverflowMenu({ children, open, onOpenChange, className }) {
    const id = useId();
    const [expanded, setExpanded] = useState(false);
    const isOpen = open ?? expanded;
    function change(next) {
        setExpanded(next);
        onOpenChange?.(next);
    }
    return (_jsx(Popout, { side: "bottom", animation: "fade", open: open, onOpenChange: change, content: _jsx(Actions, { id: id, children: children }), children: _jsx(Button, { variant: "secondary", size: "sm", icon: "more-horizontal", "aria-label": "Additional Actions", "aria-haspopup": "menu", "aria-expanded": isOpen, "aria-controls": isOpen ? id : undefined, className: className }) }));
}
function hasPendingAction(children) {
    return Children.toArray(children).some((child) => {
        if (!isValidElement(child))
            return false;
        if (child.type === ContextMenuGroup || child.type === Fragment)
            return hasPendingAction(child.props.children);
        return child.type === ContextMenuItem && child.props.loading;
    });
}
function blockActions(children) {
    return Children.map(children, (child) => {
        if (!isValidElement(child))
            return child;
        if (child.type === ContextMenuGroup || child.type === Fragment)
            return cloneElement(child, {}, blockActions(child.props.children));
        if (child.type !== ContextMenuItem || child.props.icon === 'link-external-small')
            return child;
        return cloneElement(child, { keepOpen: true, onClick: undefined });
    });
}
function Actions({ id, children }) {
    const close = usePopoutClose();
    const pending = hasPendingAction(children);
    const wasPending = useRef(false);
    useLayoutEffect(() => {
        if (wasPending.current && !pending)
            close?.();
        wasPending.current = pending;
    }, [pending, close]);
    return _jsx(ContextMenu, { id: id, "aria-label": "Additional Actions", children: pending ? blockActions(children) : children });
}
