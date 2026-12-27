'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
const SIZES = {
    xs: { box: 'min-h-6 gap-1 rounded-[4px] px-2 text-[12px]/[16px]', removable: 'pr-1', icon: 12, image: 'size-3', remove: 'h-full' },
    sm: { box: 'min-h-[30px] gap-1 py-1 rounded-[4px] px-2 text-[14px]/[18px]', removable: 'pr-1', icon: 16, image: 'size-3', remove: 'h-full' },
    md: { box: 'min-h-10 gap-2 py-1 rounded-[8px] px-3 text-[16px]/[20px]', removable: 'pr-2', icon: 18, image: 'size-4', remove: 'h-[calc(100%-8px)]' },
};
export function Tag({ size = 'md', variant, icon, emoji, avatar, image, color, selected, disabled, truncated, role, tabIndex, onClick, onRemove, className, children }) {
    const { box, removable, icon: iconSize, image: imageSize, remove } = SIZES[size];
    const content = (_jsxs(_Fragment, { children: [icon && _jsx(Icon, { name: icon, size: iconSize }), emoji && _jsx(Emoji, { value: emoji, className: "size-[1em] shrink-0" }), avatar && _jsx("img", { src: avatar, alt: "", className: cn('shrink-0 rounded-full bg-black object-cover', imageSize) }), image && _jsx("img", { src: image, alt: "", className: cn('shrink-0 object-contain', imageSize) }), color && _jsx("span", { className: cn('shrink-0 rounded-full border border-dc-text-strong', imageSize), style: { backgroundColor: color } }), _jsx("span", { className: cn('font-normal', truncated && 'truncate'), children: children })] }));
    const look = cn('inline-flex items-center border border-dc-control-secondary-border bg-dc-control-secondary-background font-dc whitespace-nowrap text-dc-control-secondary-text transition-colors duration-50 ease-in hover:duration-150 hover:ease-out', box, truncated && 'max-w-full min-w-0', onRemove && removable, variant === 'filter' && 'rounded-full', selected && 'border-dc-togglebutton-border-selected bg-dc-togglebutton-background-selected', onClick && !disabled && [
        'cursor-pointer active:border-dc-togglebutton-border-selected active:bg-dc-control-secondary-background-active',
        selected ? 'hover:bg-dc-togglebutton-background-selected-hover active:bg-dc-togglebutton-background-selected-active' : 'hover:bg-dc-control-secondary-background-hover',
    ], disabled && 'cursor-not-allowed opacity-50');
    if (!role && onClick && !onRemove) {
        return (_jsx("button", { type: "button", "aria-pressed": selected, disabled: disabled, tabIndex: tabIndex, className: cn(look, 'outline-offset-1 outline-dc-border-focus focus-visible:outline-1', className), onClick: onClick, children: content }));
    }
    const removeButton = onRemove && (_jsx("button", { type: "button", "aria-label": `Remove ${children}`, disabled: disabled, tabIndex: !role && onClick ? -1 : tabIndex, className: cn('relative flex aspect-square shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-transparent text-dc-icon transition-colors duration-50 ease-in enabled:hover:duration-150 enabled:hover:ease-out -outline-offset-1 outline-dc-border-focus focus-visible:outline-2 enabled:hover:border-dc-control-icon-only-border-hover enabled:hover:bg-dc-control-icon-only-background-hover disabled:cursor-not-allowed disabled:opacity-50', remove), onClick: (event) => {
            if (role)
                event.stopPropagation();
            onRemove();
        }, children: _jsx(Icon, { name: "x-small", size: iconSize }) }));
    if (role) {
        return (_jsx("span", { role: role, "aria-label": children, "aria-selected": onClick ? selected : undefined, "aria-disabled": disabled || undefined, "aria-description": onRemove && !disabled ? 'Press Delete to remove tag.' : undefined, tabIndex: tabIndex, className: cn(look, 'outline-offset-1 outline-dc-border-focus focus-visible:outline-1', className), onClick: disabled ? undefined : onClick, children: _jsxs("span", { role: "gridcell", className: "contents", children: [content, removeButton] }) }));
    }
    return (_jsxs("span", { tabIndex: onClick || onRemove || disabled ? undefined : tabIndex, className: cn(look, 'outline-offset-1 outline-dc-border-focus focus-visible:outline-1', onClick && 'relative has-[[aria-pressed]:focus-visible]:outline-1', className), children: [onClick ? (_jsx("button", { type: "button", "aria-pressed": selected, disabled: disabled, tabIndex: tabIndex, className: "flex min-w-0 cursor-[inherit] items-center gap-[inherit] outline-none after:absolute after:inset-0", onClick: onClick, children: content })) : content, removeButton] }));
}
