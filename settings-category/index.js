'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Children, useEffect, useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { Popover } from '../popover/index.js';
import { SETTINGS_ROW_FLASH, SettingsRowBadge, SettingsRowText } from '../settings-row/index.js';
export function SettingsCategory({ title, shortTitle = title, description, info, flash, badge, actions, notice, children, className }) {
    return (_jsxs("section", { "data-settings-category": shortTitle, "aria-label": shortTitle, className: cn('scroll-mt-6 font-dc', flash && SETTINGS_ROW_FLASH, className), children: [title && (_jsxs("div", { className: "flex items-center gap-6 pb-5", children: [_jsxs("div", { className: "flex grow flex-col gap-1", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("h3", { className: "text-[24px]/[32px] font-medium text-dc-text-strong", children: title }), badge && _jsx(SettingsRowBadge, { children: badge })] }), description && (_jsxs("div", { className: "flex items-center gap-1 text-[14px]/[18px] text-dc-text-subtle", children: [_jsx("div", { children: _jsx(SettingsRowText, { children: description }) }), info && _jsx(CategoryInfo, { ...info })] }))] }), actions && _jsx("div", { className: "flex shrink-0 items-center gap-3", children: actions })] })), _jsxs("div", { className: "flex flex-col gap-2 pt-px", children: [notice && _jsx("div", { className: "mb-2", children: notice }), children] })] }));
}
function CategoryInfo({ title, onClose, ...props }) {
    const [open, setOpen] = useState(false);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    function schedule(show) {
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setOpen(show), show ? 250 : 150);
    }
    function close() {
        clearTimeout(timer.current);
        setOpen(false);
        onClose?.();
    }
    return (_jsx("div", { className: "flex shrink-0", onMouseEnter: () => schedule(true), onMouseLeave: () => schedule(false), onFocus: () => schedule(true), onBlur: () => schedule(false), onKeyDown: (event) => event.key === 'Escape' && close(), children: _jsx(Popout, { open: open, side: props.side ?? 'top', align: props.align ?? 'center', content: _jsx(Popover, { ...props, title: title, onClose: close }), children: _jsx("button", { type: "button", "aria-label": props['aria-label'] ?? title, className: "dc-focus-ring cursor-pointer rounded-full text-dc-text", onClick: (event) => { event.stopPropagation(); schedule(true); }, children: _jsx(Icon, { name: "circle-information", size: 16 }) }) }) }));
}
export function SettingsCategoryFieldSet({ title, showTitle = true, description, compact, children, className }) {
    const id = useId();
    return (_jsxs("fieldset", { "aria-describedby": description ? id : undefined, className: cn('font-dc', className), children: [_jsx("legend", { className: showTitle ? cn('pt-2 text-[16px]/[20px] font-semibold text-dc-text-strong', description && 'pb-1') : 'sr-only', children: title }), description && _jsx("div", { id: id, className: "text-[14px]/[18px] text-dc-text", children: _jsx(SettingsRowText, { children: description }) }), _jsx("div", { className: cn('flex flex-col', compact ? 'gap-2' : 'gap-4', showTitle && 'pt-4'), children: children })] }));
}
export function SettingsCategoryList({ visibleCount = Infinity, itemName = 'items', singleItemName = 'item', description, defaultOpen, children, className }) {
    const rows = Children.toArray(children);
    const folded = rows.slice(visibleCount);
    const foldedName = folded.length === 1 ? singleItemName : itemName;
    return (_jsxs("div", { className: cn('flex flex-col gap-2 font-dc', className), children: [_jsx(LinedRows, { rows: rows.slice(0, visibleCount) }), folded.length > 0 && (_jsxs("div", { className: "group/more", children: [_jsx(Divider, { className: "transition-opacity duration-150 group-hover/more:opacity-0" }), _jsx(SettingsCategoryAccordion, { title: `Show ${folded.length} more ${foldedName}`, openTitle: `Hide ${folded.length} ${foldedName}`, description: description, defaultOpen: defaultOpen, children: _jsx("div", { className: "flex flex-col gap-2", children: _jsx(LinedRows, { rows: folded }) }) })] }))] }));
}
function LinedRows({ rows }) {
    return rows.flatMap((row, index) => (index === 0 ? [row] : [_jsx(Divider, {}, `line-${index}`), row]));
}
function Divider({ className }) {
    return _jsx("div", { className: cn('h-px w-full bg-dc-border-subtle', className) });
}
export function SettingsCategoryAccordion({ title, openTitle, description, defaultOpen = false, children, className }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);
    const [minHeight, setMinHeight] = useState();
    const id = useId();
    return (_jsxs("div", { className: cn('font-dc', className), children: [_jsxs("button", { type: "button", "aria-expanded": isOpen, "aria-controls": id, style: { minHeight: isOpen ? minHeight : undefined }, className: "-mx-3 flex min-h-12 w-[calc(100%+24px)] cursor-pointer items-center gap-3 rounded-[16px] p-3 text-left dc-focus-ring transition-colors duration-150 hover:bg-dc-interactive-background-hover", onClick: (event) => {
                    if (!isOpen)
                        setMinHeight(event.currentTarget.clientHeight);
                    setIsOpen(!isOpen);
                }, children: [_jsxs("span", { className: "flex grow flex-col gap-1", children: [_jsx("span", { className: "text-[16px]/[20px] font-medium text-dc-text-strong", children: isOpen ? openTitle : title }), !isOpen && description && _jsx("span", { className: "text-[14px]/[18px] text-dc-text-subtle", children: description })] }), _jsx("span", { className: "flex size-12 shrink-0 items-center justify-center rounded-[8px] bg-dc-background-mod-subtle text-dc-icon-strong", children: _jsx(Icon, { name: "chevron-large-up", className: cn('transition-transform duration-200 ease-out', !isOpen && 'rotate-x-180') }) })] }), _jsx("div", { id: id, className: cn('grid transition-[grid-template-rows] duration-200 ease-in-out', isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'), children: _jsx("div", { className: cn('-mx-3 min-h-0 overflow-y-clip px-3', !isOpen && 'invisible'), children: _jsx("div", { className: "flex flex-col gap-4 pt-4", children: children }) }) })] }));
}
export function SettingsCategorySplit({ children, className }) {
    return _jsx("div", { className: cn('grid grid-cols-2 items-start gap-4 [@media(max-width:800px)]:grid-cols-1', className), children: children });
}
export function SettingsCategoryCard({ header, children, className }) {
    return (_jsxs("div", { className: cn('w-full overflow-hidden rounded-[12px] border border-dc-border-muted', className), children: [header && _jsx("div", { className: cn('bg-dc-background-mod-muted px-5 py-3', children && 'border-b border-dc-border-muted'), children: header }), children && _jsx("div", { className: "flex flex-col gap-2 bg-dc-background-mod-subtle p-5", children: children })] }));
}
/** Links to other pages, at the end of a category. The rows are of the type `link`. */
export function SettingsCategoryRelated({ children, className }) {
    return (_jsxs("div", { className: cn('flex flex-col gap-2 pt-2 font-dc', className), children: [_jsx("h4", { className: "mb-1 text-[16px]/[20px] font-semibold text-dc-text-muted", children: "Related Settings" }), children] }));
}
