'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
const BOX = 'mt-3 rounded-[8px] border border-dc-interactive-background-hover bg-dc-message-background-hover p-3';
export function QuestBarPlatforms({ onSelect, className }) {
    return (_jsxs("div", { className: cn('mt-3 grid gap-2', className), children: [_jsx(Button, { variant: "secondary", size: "sm", icon: "screen", iconPosition: "end", onClick: () => onSelect?.('desktop'), children: "Quest on Desktop" }), _jsx(Button, { variant: "secondary", size: "sm", icon: "game-controller", iconPosition: "end", onClick: () => onSelect?.('console'), children: "Quest on Console" })] }));
}
export function QuestBarNotice({ title, children, className }) {
    return (_jsxs("div", { className: cn(BOX, className), children: [_jsxs("div", { className: "mb-1.5 flex items-center gap-1.5", children: [_jsx(Icon, { name: "circle-error", size: 16, className: "shrink-0 text-dc-text-feedback-warning" }), _jsx("h4", { className: "text-[12px]/[16px] font-medium text-dc-text", children: title })] }), _jsx("p", { className: "text-[12px]/[16px] text-pretty text-dc-text-muted", children: children })] }));
}
export function QuestBarSteps({ steps, title = 'Console Requirements', children, className }) {
    const current = steps.findIndex(({ done }) => !done);
    return (_jsxs("div", { className: cn(BOX, className), children: [_jsx("h4", { className: "mb-3 text-[12px]/[16px] font-semibold text-dc-text-strong", children: title }), _jsx("ol", { children: steps.map(({ label, done, linkLabel, onLinkClick }, index) => {
                    const hasNext = index < steps.length - 1;
                    return (_jsxs("li", { "aria-current": index === current ? 'step' : undefined, className: "flex gap-2.5", children: [_jsxs("span", { className: "flex flex-col items-center", children: [_jsx("span", { className: cn('flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-dc-interactive-background-selected dc-light:border-dc-opacity-black-8', index === current && 'border-white dc-light:border-black', done && 'border-transparent bg-dc-brand-500 dc-light:border-transparent'), children: done && _jsx(Icon, { name: "checkmark-large-bold", size: 14, className: "shrink-0 text-white" }) }), hasNext && _jsx("span", { className: cn('min-h-3 w-0.5 flex-1', done ? 'bg-[linear-gradient(to_top,#fff_30%,#6b6e7b2e)] shadow-[0_0_5px_#ffffff80] dc-light:bg-black dc-light:bg-none' : 'bg-dc-interactive-background-selected') })] }), _jsxs("span", { className: cn('flex flex-col items-start pt-[3px] text-[12px]/[16px] font-medium', index === current ? 'text-dc-text' : 'text-dc-text-muted', hasNext && 'pb-3'), children: [label, linkLabel && _jsx("button", { type: "button", className: "dc-focus-ring mt-1 cursor-pointer rounded-[4px] text-[10px]/[12px] font-normal text-dc-text-link hover:underline", onClick: onLinkClick, children: linkLabel })] })] }, label));
                }) }), children] }));
}
export function QuestBarLaunchCheck({ gameName, error, loading, onCheck, className }) {
    const title = error ? `${gameName ?? 'Eligible games'} not detected` : `Launched ${gameName ?? 'a game'}?`;
    return (_jsxs("div", { className: cn('mt-4 border-t border-dc-border-subtle', className), children: [_jsxs("div", { className: "mt-4 flex h-4 items-center gap-1", children: [_jsx(Icon, { name: "circle-error", size: 16, className: cn('shrink-0', error ? 'text-dc-text-feedback-critical' : 'text-dc-text-feedback-warning') }), _jsx("h4", { className: "text-[12px]/[16px] font-medium", children: title }), _jsx("button", { type: "button", "aria-label": "Check For Launches", className: "dc-focus-ring ml-auto cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover active:text-dc-interactive-text-active disabled:cursor-default dc-light:text-[#0000007a]", disabled: loading, onClick: onCheck, children: _jsx(Icon, { name: "refresh", size: 16, className: cn(loading && 'animate-spin motion-reduce:animate-none') }) })] }), _jsx("p", { className: cn('mt-2 text-[10px]/[12px] text-dc-text-muted', loading && 'opacity-50'), children: error ?? `We automatically check for launched games, but no one’s perfect. Hit the refresh button to check if you’ve launched ${gameName ? `${gameName}.` : 'any eligible games on your connected console'}` })] }));
}
