'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useState } from 'react';
import { cn, isImageUrl } from '../utils.js';
import { Button } from '../button/index.js';
import { Emoji } from '../emoji/index.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
import { Tooltip } from '../tooltip/index.js';
import { superReactionStyle } from './reactions-super.js';
const DIGIT_WIDTH = 12;
const TOOLTIP_DELAY_MS = 500;
const SUPER_TOOLTIP_DELAY_MS = 750;
const CHIP_CLASS = 'dc-focus-ring me-1 mb-1 flex shrink-0 cursor-pointer items-center rounded-[8px] border border-transparent bg-dc-background-mod-subtle transition-[background-color,border-color] duration-100 ease-[ease] hover:border-dc-reaction-border-hover hover:bg-dc-reaction-background-hover hover:text-dc-interactive-text-active active:border-dc-reaction-border-active active:bg-dc-reaction-background-active';
const SUPER_CLASS = [
    'relative isolate text-[rgb(var(--super-dark-accent))] hover:text-[rgb(var(--super-dark-accent))] dc-light:text-[rgb(var(--super-light-accent))] dc-light:hover:text-[rgb(var(--super-light-accent))]',
    'bg-[rgb(var(--super-dark)/var(--super-dark-opacity))] hover:bg-[rgb(var(--super-dark)/var(--super-dark-opacity))] active:bg-[rgb(var(--super-dark)/var(--super-dark-opacity))]',
    'dc-light:bg-[rgb(var(--super-light)/var(--super-light-opacity))] dc-light:hover:bg-[rgb(var(--super-light)/var(--super-light-opacity))] dc-light:active:bg-[rgb(var(--super-light)/var(--super-light-opacity))]',
    'before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[8px] before:opacity-35 before:shadow-[0_0_16px_rgb(var(--super-dark-accent))] dc-light:before:shadow-[0_0_16px_rgb(var(--super-light-accent))]',
];
const SUPER_SELECTED_CLASS = 'border-[rgb(var(--super-dark))] hover:border-[rgb(var(--super-dark))] active:border-[rgb(var(--super-dark))] dc-light:border-[rgb(var(--super-light))] dc-light:hover:border-[rgb(var(--super-light))] dc-light:active:border-[rgb(var(--super-light))]';
const keyOf = ({ emoji, superColor }) => (superColor ? `super:${emoji}` : emoji);
export function Reactions({ reactions, showAddButton = true, readOnly, hiddenCount = 0, hasNitro = true, picker, onToggle, onAdd, onViewAll, onUnlockNitro, className }) {
    const [added, setAdded] = useState([]);
    const [toggled, setToggled] = useState({});
    const all = [...reactions, ...added.filter((emoji) => !reactions.some((reaction) => keyOf(reaction) === emoji)).map((emoji) => ({ emoji, count: 0 }))];
    const shown = all
        .map((reaction) => {
        const isReacted = toggled[keyOf(reaction)] ?? reaction.selected ?? false;
        return { ...reaction, selected: isReacted, count: reaction.count === undefined ? undefined : reaction.count + Number(isReacted) - Number(reaction.selected ?? false) };
    })
        .filter(({ count }) => count !== 0);
    if (shown.length === 0)
        return null;
    function toggle(reaction) {
        if (readOnly)
            return;
        if (reaction.superColor && !hasNitro) {
            onUnlockNitro?.();
            return;
        }
        const isReacted = !reaction.selected;
        setToggled({ ...toggled, [keyOf(reaction)]: isReacted });
        onToggle?.(reaction.emoji, isReacted, Boolean(reaction.superColor));
    }
    function add(emoji) {
        if (readOnly)
            return;
        setAdded([...added.filter((other) => other !== emoji), emoji]);
        if (shown.some((reaction) => keyOf(reaction) === emoji && reaction.selected))
            return;
        setToggled({ ...toggled, [emoji]: true });
        onToggle?.(emoji, true, false);
    }
    const addButton = (_jsx(Tooltip, { label: "Add Reaction", children: _jsx("button", { type: "button", "aria-label": "Add Reaction", className: cn(CHIP_CLASS, 'px-[7px] py-[5px] text-dc-interactive-text'), onClick: onAdd, children: _jsx(Icon, { name: "reaction", size: 18 }) }) }));
    return (_jsxs("div", { "data-discord-reactions": "", onClick: (event) => event.stopPropagation(), className: cn('-mb-2 flex flex-wrap items-center pt-0.5 pb-1.5', className), children: [shown.map((reaction) => (_jsx(ReactionChip, { reaction: reaction, readOnly: readOnly, hasNitro: hasNitro, onToggle: () => toggle(reaction), onView: () => onViewAll?.(reaction.emoji), onUnlockNitro: onUnlockNitro }, keyOf(reaction)))), hiddenCount > 0 && _jsxs("button", { type: "button", "aria-label": `View all reactions, ${hiddenCount} more`, className: cn(CHIP_CLASS, 'self-stretch px-1.5 text-[14px]/[18px]'), onClick: () => onViewAll?.(), children: ["+", hiddenCount] }), showAddButton && !readOnly && (picker ? (_jsx(Popout, { content: (close) => picker((emoji) => {
                    add(emoji);
                    close();
                }), children: addButton })) : addButton)] }));
}
function ReactionChip(props) {
    const { reaction, readOnly, onToggle } = props;
    const { emoji, count, selected, name, superColor } = reaction;
    const emojiName = (name ?? (isImageUrl(emoji) ? '' : emoji)).replace(/[:_]/g, ' ').trim();
    const kind = superColor ? 'super reaction' : 'reaction';
    const action = selected ? `remove your ${kind}` : superColor ? 'super react' : 'react';
    const label = [emojiName, count !== undefined && `${count} ${kind}${count === 1 ? '' : 's'}`, `press to ${action}`].filter(Boolean).join(', ');
    const chip = (_jsxs("button", { type: "button", "aria-label": label, "aria-pressed": selected, "aria-disabled": readOnly, onClick: onToggle, style: superColor ? superReactionStyle(superColor) : undefined, className: cn(CHIP_CLASS, 'px-1.5 py-0.5 font-semibold text-dc-text-subtle', readOnly && 'cursor-not-allowed', selected &&
            'border-dc-background-brand bg-dc-reaction-background-reacted text-dc-reaction-text-reacted hover:border-dc-background-brand hover:bg-dc-reaction-background-reacted hover:text-dc-reaction-text-reacted active:border-dc-background-brand active:bg-dc-reaction-background-reacted', superColor && SUPER_CLASS, superColor && selected && SUPER_SELECTED_CLASS), children: [_jsx(Emoji, { value: emoji, className: "my-0.5 size-5 [&:is(span)]:text-[20px]/[20px] [&:is(span)]:text-dc-text [&:is(span)]:[font-variant-emoji:emoji]" }), count !== undefined && _jsx("span", { className: "ml-1.5 text-center text-[16px]/[16px]", style: { minWidth: DIGIT_WIDTH * String(count).length }, children: count })] }));
    if (readOnly || !name || count === undefined)
        return chip;
    return _jsx(Tooltip, { rich: true, ariaHidden: true, className: "max-w-[320px] p-0", delay: superColor ? SUPER_TOOLTIP_DELAY_MS : TOOLTIP_DELAY_MS, label: _jsx(ReactionTooltip, { ...props, name: name, count: count }), children: chip });
}
function ReactionTooltip({ reaction, name, count, hasNitro, onToggle, onView, onUnlockNitro }) {
    const { emoji, superColor, selected, details } = reaction;
    return (_jsxs("span", { className: "block p-4 text-start", children: [_jsxs("button", { type: "button", className: "dc-focus-ring group/reactors flex cursor-pointer items-center text-start wrap-break-word hyphens-auto", onClick: onView, children: [_jsx(Emoji, { value: emoji, className: "size-8 shrink-0" }), _jsx(Reactors, { reaction: reaction, name: name, count: count })] }), superColor && (_jsxs("span", { className: "mt-3 flex items-center border-t border-dc-border-subtle pt-2 font-normal", children: [hasNitro && _jsx(Icon, { name: "nitro-wheel", size: 24, className: "mr-[5px]" }), selected ? (_jsx("span", { className: "ml-3", children: "You've sent this Super Reaction" })) : hasNitro ? (_jsx("button", { type: "button", className: "ml-3 cursor-pointer dc-focus-ring", onClick: onToggle, children: "Add Super Reaction" })) : (_jsxs("span", { children: ["Want to start the hype train? Get Nitro to add a Super Reaction.", _jsx(Button, { variant: "expressive", fullWidth: true, className: "mt-2", onClick: onUnlockNitro, children: "Unlock with Nitro" })] }))] })), details && _jsx(EmojiDetails, { children: details })] }));
}
function EmojiDetails({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    if (isOpen)
        return _jsx("span", { className: "mt-4 block border-t border-dc-border-subtle pt-4 font-normal", children: children });
    return (_jsxs("button", { type: "button", className: "mt-2 flex w-full cursor-pointer justify-center rounded-[4px] bg-[color-mix(in_srgb,var(--dc-primary-300)_10%,transparent)] py-1.5 font-normal text-dc-interactive-text-hover transition-colors duration-125 dc-focus-ring hover:text-dc-interactive-text-active dc-light:bg-[color-mix(in_srgb,var(--dc-primary-700)_10%,transparent)]", onClick: (event) => {
            // A click that reaches the tooltip closes it.
            event.stopPropagation();
            setIsOpen(true);
        }, children: ["See emoji details", _jsx(Icon, { name: "chevron-small-right", size: 16, className: "mt-0.5" })] }));
}
function Reactors({ reaction, name, count }) {
    const { userNames = [], superColor } = reaction;
    const others = Math.max(0, count - userNames.length);
    const noun = userNames.length === 0 ? ['person', 'people'] : ['other', 'others'];
    const rest = `${others} ${others === 1 ? noun[0] : noun[1]}`;
    const hasLink = userNames.length > 0 || others > 1;
    const people = [...userNames];
    if (others > 0)
        people.push(hasLink ? _jsx("span", { className: "text-dc-text-link group-hover/reactors:underline", children: rest }) : rest);
    const superVerb = userNames.length === 0 ? 'super reaction sent by' : 'Super reacted by';
    return (_jsxs("span", { className: "ml-3 font-normal", children: [":", name, ": ", superColor ? superVerb : 'reacted by', ' ', people.map((person, index) => _jsxs(Fragment, { children: [index > 0 && separator(index, people.length), person] }, index))] }));
}
function separator(index, count) {
    if (index < count - 1)
        return ', ';
    return count > 2 ? ', and ' : ' and ';
}
