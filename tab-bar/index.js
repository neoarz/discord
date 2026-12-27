'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
const BARS = { vertical: 'flex-col', underline: 'border-b border-dc-border-subtle', pill: '', 'pill-sm': '', rail: 'relative z-1 -mx-2 -mt-2 flex-1 items-center gap-8 overflow-x-auto px-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' };
const RAIL_MOTION = 'duration-[598ms] ease-[linear(0,0.00508_1%,0.02111_2.1%,0.04883_3.3%,0.08833_4.6%,0.13142_5.8%,0.18324_7.1%,0.48034_13.9%,0.55807_15.8%,0.62269_17.5%,0.6919_19.5%,0.75326_21.5%,0.80671_23.5%,0.85247_25.5%,0.89618_27.8%,0.93123_30.1%,0.96072_32.6%,0.9833_35.2%,1.0001_38%,1.01135_41%,1.01793_44.4%,1.02007_48.4%,1.00268_74.6%,1)] motion-reduce:transition-none';
const UNDERLINE = 'after:absolute after:inset-x-0 after:top-full after:z-1 after:-mt-0.5 after:h-0.5 after:rounded-t-[2px]';
const TABS = {
    vertical: 'mb-1 overflow-hidden rounded-[8px] p-2 text-[16px]/[20px] font-medium',
    underline: 'not-first:ml-6 -mb-px pb-4 text-[14px]/[14px] font-semibold aria-disabled:cursor-not-allowed',
    rail: 'pb-4 text-[16px]/[20px] font-medium hover:text-dc-text-subtle active:text-dc-text-subtle aria-selected:cursor-pointer aria-selected:hover:text-dc-text-strong aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
    pill: 'mx-2 min-h-8 rounded-[8px] px-3 py-1 text-[16px]/[20px] font-medium aria-disabled:cursor-not-allowed',
    'pill-sm': 'mx-2 h-8 min-w-10 justify-center rounded-[8px] px-3 text-[16px]/[20px] font-medium aria-disabled:cursor-not-allowed',
};
const KEYS = {
    horizontal: { previous: 'ArrowLeft', next: 'ArrowRight' },
    vertical: { previous: 'ArrowUp', next: 'ArrowDown' },
};
export function TabBar({ tabs, orientation = 'horizontal', variant = 'underline', color = 'grey', size = 'md', value, defaultValue, onSelect, className, ...props }) {
    const first = tabs.find(isEnabledTab);
    const [picked, setPicked] = useState(defaultValue ?? first?.value);
    const look = orientation === 'vertical' ? 'vertical' : variant === 'pill' && size === 'sm' ? 'pill-sm' : variant;
    const selected = value ?? (look === 'rail' && !tabs.some((tab) => isEnabledTab(tab) && tab.value === picked) ? first?.value : picked);
    if (value === undefined && selected !== picked)
        setPicked(selected);
    const railRef = useRef(null);
    useLayoutEffect(() => {
        const rail = railRef.current;
        if (!rail?.parentElement)
            return;
        const place = () => {
            const tab = rail.parentElement?.querySelector('[aria-selected="true"]');
            rail.style.width = `${tab?.offsetWidth ?? 0}px`;
            rail.style.translate = `${tab?.offsetLeft ?? 0}px`;
        };
        place();
        // The font can arrive after the first drawing and change the width of the tabs.
        const observer = new ResizeObserver(place);
        for (const tab of rail.parentElement.querySelectorAll('[role="tab"]'))
            observer.observe(tab);
        return () => observer.disconnect();
    }, [selected, tabs, look]);
    // Without this, the Tab key would skip a bar where no tab is selected.
    const tabStop = tabs.filter(isTab).find((tab) => tab.value === selected) ?? first;
    // Only the rail skips disabled tabs and wraps at the ends.
    function handleKeyDown(event) {
        const rail = look === 'rail';
        const selector = rail ? '[role="tab"]:not([aria-disabled="true"])' : '[role="tab"]';
        const tabElements = [...event.currentTarget.querySelectorAll(selector)];
        const focused = tabElements.findIndex((element) => element === document.activeElement);
        if (focused < 0)
            return;
        const targets = {
            [KEYS[orientation].previous]: tabElements[focused - 1] ?? (rail ? tabElements.at(-1) : undefined),
            [KEYS[orientation].next]: tabElements[focused + 1] ?? (rail ? tabElements[0] : undefined),
            Home: tabElements[0],
            End: tabElements.at(-1),
        };
        const target = targets[event.key];
        if (!target)
            return;
        event.preventDefault();
        target.focus();
    }
    const list = (_jsxs("div", { role: "tablist", "aria-orientation": orientation, className: cn('flex min-w-0', BARS[look], look !== 'rail' && className), onKeyDown: handleKeyDown, ...props, children: [tabs.map((tab, index) => {
                if (tab.type === 'separator')
                    return _jsx("div", { className: "mx-2 my-2 h-px shrink-0 bg-dc-border-subtle" }, index);
                if (tab.type === 'header')
                    return _jsx("div", { className: "shrink-0 truncate p-2 text-[14px]/[18px] font-medium text-dc-text-muted", children: tab.label }, index);
                return (_jsx(TabBarButton, { tab: tab, look: look, color: color, isSelected: !tab.onClick && tab.value === selected, isTabStop: tab.onClick ? !tab.disabled : tab === tabStop, onClick: () => {
                        if (tab.disabled)
                            return;
                        if (tab.onClick)
                            return tab.onClick();
                        setPicked(tab.value);
                        onSelect?.(tab.value);
                    } }, tab.value));
            }), look === 'rail' && _jsx("span", { ref: railRef, "aria-hidden": true, className: cn('absolute bottom-0 left-0 h-0.5 rounded-full bg-dc-tabs-indicator-default transition-[translate,width]', RAIL_MOTION) })] }));
    if (look !== 'rail')
        return list;
    return (_jsx("div", { className: cn('relative flex min-w-0 items-center before:absolute before:inset-x-0 before:bottom-0 before:h-0.5 before:rounded-full before:bg-dc-border-subtle', className), children: list }));
}
function isTab(tab) {
    return tab.type !== 'header' && tab.type !== 'separator' && !tab.onClick;
}
function isEnabledTab(tab) {
    return isTab(tab) && !tab.disabled;
}
function TabBarButton({ tab: { label, icon, count, trailing, variant, disabled, onClick: action }, look, color, isSelected, isTabStop, onClick }) {
    const content = (_jsxs(_Fragment, { children: [icon && _jsx(Icon, { name: icon, size: 20, className: "shrink-0" }), _jsx("span", { className: cn(icon || (look === 'vertical' && !trailing) ? 'min-w-0 truncate' : 'shrink-0', look !== 'pill-sm' && 'grow'), children: label }), look === 'rail' && count !== undefined && _jsxs("span", { className: "text-[14px]/[18px]", children: ["(", count.toLocaleString('en-US'), ")"] }), trailing && _jsx("span", { className: cn('flex items-center font-normal text-dc-text-muted', look !== 'vertical' && 'shrink-0'), children: trailing })] }));
    return (_jsx("button", { type: "button", role: action ? undefined : 'tab', "aria-selected": action ? undefined : isSelected, tabIndex: isTabStop ? 0 : -1, "aria-disabled": disabled, className: cn('relative flex min-w-0 shrink-0 cursor-pointer items-center gap-2 text-left whitespace-nowrap text-dc-text-subtle hover:text-dc-text-strong active:text-dc-text-strong aria-disabled:cursor-default', look === 'rail' ? ['group/rail outline-none transition-colors', RAIL_MOTION] : 'dc-focus-ring transition-[background-color] duration-300', TABS[look], look === 'vertical' && 'gap-0 justify-between', look === 'vertical' && icon && 'gap-2', look !== 'underline' && look !== 'rail' && !disabled && 'hover:bg-dc-background-mod-subtle active:bg-dc-background-mod-strong', look === 'underline' && ['hover:after:content-[""]', UNDERLINE, color === 'brand' ? 'after:bg-dc-text-brand' : 'after:bg-dc-interactive-text-active', !isSelected && 'after:content-none'], isSelected && 'cursor-default text-dc-text-strong', isSelected && (look === 'underline' ? (color === 'brand' ? 'text-dc-text-brand' : 'text-dc-interactive-text-active hover:text-dc-interactive-text-active') : look !== 'rail' && 'bg-dc-background-mod-strong hover:bg-dc-background-mod-strong'), variant === 'primary' && disabled && 'bg-dc-control-primary-background', 
        // An underlined blue tab is the only one that still lights up.
        disabled && look !== 'rail' && ['text-dc-text-muted', !(look === 'underline' && color === 'brand') && 'hover:text-dc-text-muted active:text-dc-text-muted'], variant === 'primary' && !disabled && (isSelected ? 'bg-dc-opacity-blurple-16 text-dc-text-brand hover:bg-dc-opacity-blurple-16 hover:text-dc-text-brand' : 'bg-dc-control-primary-background text-white hover:bg-dc-control-primary-background-hover hover:text-white active:bg-dc-control-primary-background-active active:text-white'), variant === 'danger' && !disabled && 'text-dc-text-feedback-critical hover:bg-dc-background-feedback-mod-critical hover:text-dc-text-feedback-critical active:bg-dc-background-feedback-mod-critical active:text-white', variant === 'danger' && !disabled && isSelected && 'bg-dc-background-feedback-mod-critical text-white hover:text-white'), onClick: onClick, children: look === 'rail' ? (_jsx("span", { className: "flex items-center justify-center gap-2 rounded-[4px] group-focus-visible/rail:outline-2 group-focus-visible/rail:outline-offset-2 group-focus-visible/rail:outline-dc-border-focus", children: content })) : content }));
}
