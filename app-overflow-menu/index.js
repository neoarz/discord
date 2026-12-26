'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { Button } from '../button/index.js';
import { ContextMenu } from '../context-menu/index.js';
import { Popout } from '../popout/index.js';
export function AppOverflowMenu({ children, open, onOpenChange, className }) {
    return (_jsx(Popout, { side: "bottom", open: open, onOpenChange: onOpenChange, content: _jsx(ContextMenu, { "aria-label": "Additional Actions", children: children }), children: _jsx(Button, { variant: "secondary", size: "sm", icon: "more-horizontal", "aria-label": "Additional Actions", "aria-haspopup": "menu", className: className }) }));
}
