'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { RolePill } from '../role-pill/index.js';
import { Tooltip } from '../tooltip/index.js';
const BUTTON = 'dc-focus-ring flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-[8px] text-[12px]/[16px] text-dc-interactive-text transition-colors duration-50 ease-in hover:text-dc-interactive-text-hover hover:duration-150 hover:ease-out';
const PROFILE_BORDER = 'group-data-themed/profile:border-dc-user-profile-border';
const GAP = 4;
const NO_COLOR = '#c4c9ce';
export function RoleList({ roles, maxLines, defaultOpen = false, editable, canAdd = editable, onAdd, onRemove, className, ...props }) {
    const listRef = useRef(null);
    const moreRef = useRef(null);
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const [measured, setMeasured] = useState();
    // All pills are drawn until the current roles are measured.
    const fit = maxLines && measured?.roles === roles && measured.maxLines === maxLines && measured.editable === editable && measured.canAdd === canAdd ? measured : undefined;
    const shown = isOpen || !fit ? roles : roles.slice(0, fit.count);
    const hiddenCount = roles.length - shown.length;
    const canExpand = fit ? fit.count < roles.length : Boolean(maxLines) && roles.length > 1;
    const moreLabel = isOpen ? 'Collapse Roles' : 'View All Roles';
    useLayoutEffect(() => {
        const list = listRef.current;
        if (!list || !maxLines)
            return;
        const lastLine = list.clientWidth - (canAdd ? 24 + GAP : 0);
        const lastLineWithMore = lastLine - (moreRef.current?.getBoundingClientRect().width ?? 0) - GAP;
        if (fit) {
            // The button now has its real number, which can be a little wider.
            if (fit.count < roles.length && fit.room !== lastLineWithMore)
                setMeasured({ ...fit, room: lastLineWithMore });
            return;
        }
        const widths = Array.from(list.querySelectorAll('[data-discord-role]'), (pill) => pill.getBoundingClientRect().width);
        const all = countFitting(widths, list.clientWidth, maxLines, lastLine);
        if (all === widths.length)
            setMeasured({ roles, maxLines, editable, canAdd, count: all, room: lastLine });
        else
            setMeasured({ roles, maxLines, editable, canAdd, count: countFitting(widths, list.clientWidth, maxLines, lastLineWithMore), room: lastLineWithMore });
    }, [roles, maxLines, editable, canAdd, fit]);
    useEffect(() => {
        const list = listRef.current;
        if (!list || !maxLines)
            return;
        let width = list.clientWidth;
        const observer = new ResizeObserver(() => {
            // Measuring changes the height, so only the width counts.
            if (list.clientWidth === width)
                return;
            width = list.clientWidth;
            setMeasured(undefined);
        });
        observer.observe(list);
        return () => observer.disconnect();
    }, [maxLines]);
    return (_jsxs("div", { ref: listRef, role: "list", "aria-label": "Roles", className: cn('mt-0.5 flex min-w-0 flex-wrap gap-1 font-dc', className), ...props, children: [shown.map((role, index) => (_jsx(RolePill, { role: "listitem", "data-discord-role": "", className: PROFILE_BORDER, style: { maxWidth: isOpen || index < shown.length - 1 ? undefined : fit?.room }, color: role.color ?? NO_COLOR, iconUrl: role.iconUrl, icon: role.icon, onRemove: (role.canRemove ?? editable) ? () => onRemove?.(role) : undefined, children: role.name }, role.name))), canExpand && (_jsx(Tooltip, { label: moreLabel, children: _jsx("button", { ref: moreRef, type: "button", "aria-expanded": isOpen, "aria-label": isOpen ? moreLabel : `View ${hiddenCount} more`, className: cn(BUTTON, PROFILE_BORDER, 'border border-dc-border-subtle px-1 hover:bg-dc-background-mod-subtle', !isOpen && 'pr-2 pl-1.5'), onClick: () => setIsOpen(!isOpen), children: isOpen ? _jsx(Icon, { name: "chevron-small-left", size: 16 }) : `+${hiddenCount || roles.length - 1}` }) })), canAdd && (_jsx(Tooltip, { label: roles.length ? 'Add role' : null, children: _jsxs("button", { type: "button", "aria-label": "Add role", className: cn(BUTTON, 'gap-0.5', roles.length === 0 && 'pr-1'), onClick: onAdd, children: [_jsx(Icon, { name: "plus-small", size: 18 }), roles.length === 0 && 'Add role'] }) }))] }));
}
function countFitting(widths, lineWidth, lines, lastLine) {
    let count = 0;
    for (let line = 1; line <= lines; line++) {
        const room = line === lines ? lastLine : lineWidth;
        let used = 0;
        for (let width = widths[count]; width !== undefined && used + Math.min(width, room) <= room; width = widths[count]) {
            used += Math.min(width, room) + GAP;
            count++;
        }
    }
    return count;
}
