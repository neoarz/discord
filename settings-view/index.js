'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useLayoutEffect, useRef } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { SettingsRowBadge, SettingsRowText } from '../settings-row/index.js';
import { TabBar } from '../tab-bar/index.js';
const WIDTHS = {
    default: 'max-w-[740px] px-10 pt-15 pb-20',
    wide: 'max-w-[740px] pt-15 pr-2.5 pb-20 pl-10',
    minimal: 'max-w-[740px] pr-10',
    fluid: '',
};
export function SettingsView({ sidebar, title, tabs = [], selected, onSelect, size = 'default', unsavedChanges, onClose, className, children, ...props }) {
    const scroller = useRef(null);
    useLayoutEffect(() => {
        if (scroller.current)
            scroller.current.scrollTop = 0;
    }, [selected]);
    return (_jsxs("div", { className: cn('@container/settings-view flex size-full overflow-hidden bg-dc-background-base-lowest font-dc text-dc-text', className), ...props, children: [_jsx("div", { className: "dc-scrollbar-thin dc-scrollbar-fade flex min-w-68 flex-[1_0_264px] items-start [scrollbar-gutter:stable] @max-[780px]/settings-view:min-w-0 @max-[780px]/settings-view:flex-[1_1_30%] justify-end overflow-x-hidden overflow-y-auto", children: _jsx("div", { className: "box-border w-[264px] max-w-full py-15 pr-1.5 pl-5", children: sidebar ?? (_jsxs("nav", { children: [_jsx("div", { className: "truncate p-2 text-[14px]/[18px] font-medium text-dc-text-muted", children: title }), _jsx(TabBar, { "aria-label": "Settings", orientation: "vertical", tabs: tabs, value: selected, onSelect: (value) => {
                                    if (selected === undefined && scroller.current)
                                        scroller.current.scrollTop = 0;
                                    onSelect?.(value);
                                } })] })) }) }), _jsxs("div", { className: "relative flex min-w-0 flex-[1_1_800px] @max-[780px]/settings-view:flex-[1_1_70%] bg-dc-background-base-low", children: [_jsxs("div", { ref: scroller, className: "dc-scrollbar flex h-full min-w-0 flex-1 items-start overflow-x-hidden overflow-y-scroll", children: [_jsx("main", { className: cn('relative box-border min-h-full min-w-[460px] flex-1 @max-[780px]/settings-view:max-w-full @max-[780px]/settings-view:min-w-0', WIDTHS[size]), children: children }), _jsx("div", { className: "mr-[21px] shrink-0 basis-9 self-stretch pt-15 @max-[780px]/settings-view:absolute @max-[780px]/settings-view:inset-y-0 @max-[780px]/settings-view:right-4 @max-[780px]/settings-view:mr-0", children: _jsx("div", { className: "sticky top-15", children: _jsx(SettingsViewCloseButton, { onClick: onClose }) }) })] }), unsavedChanges && _jsx("div", { className: "absolute right-[71px] bottom-0 left-0 z-2 box-border max-w-[740px] px-5 pb-5", children: unsavedChanges })] })] }));
}
export function SettingsViewCloseButton({ onClick }) {
    return (_jsxs("div", { className: "flex flex-col items-center text-dc-interactive-text", children: [_jsx("button", { type: "button", "aria-label": "Close", className: "peer flex size-9 cursor-pointer items-center justify-center rounded-full border-2 dc-focus-ring hover:bg-dc-interactive-background-hover hover:text-dc-interactive-text-hover active:translate-y-px active:bg-dc-interactive-background-active active:text-dc-interactive-text-active", onClick: onClick, children: _jsx(Icon, { name: "x-small", size: 18 }) }), _jsx("span", { "aria-hidden": true, className: "mt-1.5 text-[12px]/[16px] font-semibold peer-hover:text-dc-interactive-text-hover peer-active:text-dc-interactive-text-active", children: "ESC" })] }));
}
export function SettingsViewHeader({ title, description, badge, actions, className }) {
    return (_jsxs("header", { className: cn('mb-6 flex items-start justify-between gap-4 font-dc', className), children: [_jsxs("div", { className: "flex min-w-0 flex-col gap-2", children: [_jsxs("h2", { className: "flex items-center gap-2 text-[20px]/[24px] font-semibold text-dc-text-strong", children: [title, badge && _jsx(SettingsRowBadge, { children: badge })] }), description && _jsx("div", { className: "text-[14px]/[18px] text-dc-text-subtle", children: _jsx(SettingsRowText, { children: description }) })] }), actions] }));
}
/** Fields under one heading. Its rows are SettingsRow with `flush`. */
export function SettingsViewFieldSet({ title, description, badge, children, className }) {
    const descriptionId = useId();
    return (_jsxs("fieldset", { "aria-describedby": description ? descriptionId : undefined, className: cn('flex flex-col gap-4 font-dc', className), children: [_jsxs("legend", { className: "mb-3 flex items-center gap-2 text-[20px]/[24px] font-medium text-dc-text-strong", children: [title, badge && _jsx(SettingsRowBadge, { children: badge })] }), description && _jsx("div", { id: descriptionId, className: "-mt-2 text-[14px]/[18px] text-dc-text", children: _jsx(SettingsRowText, { children: description }) }), _jsx("div", { className: "flex flex-col gap-6", children: children })] }));
}
