'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Tag } from '../tag/index.js';
const STEPS = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
export function TagGroup({ tags, size, variant, value, defaultValue, multiple, disabled, onSelect, removable, onRemove, className, ...props }) {
    const [picked, setPicked] = useState([defaultValue ?? []].flat());
    const selected = value === undefined ? picked : [value].flat();
    const [removed, setRemoved] = useState([]);
    const [focused, setFocused] = useState();
    const isSelectable = value !== undefined || defaultValue !== undefined || multiple || Boolean(onSelect);
    // Once a removed tag has left `tags`, it can be added again.
    const hidden = removed.filter((id) => tags.some((tag) => tagId(tag) === id));
    if (hidden.length < removed.length)
        setRemoved(hidden);
    const shown = tags.filter((tag) => !removed.includes(tagId(tag)));
    const enabled = shown.filter((tag) => !disabled && !tag.disabled).map(tagId);
    const tabStop = focused !== undefined && enabled.includes(focused) ? focused : enabled[0];
    function toggle(id) {
        const others = multiple ? selected.filter((other) => other !== id) : [];
        const next = selected.includes(id) ? others : [...others, id];
        setPicked(next);
        onSelect?.(next);
    }
    function remove(ids) {
        setRemoved([...removed, ...ids]);
        for (const id of ids)
            onRemove?.(id);
    }
    function handleFocus({ currentTarget, target }) {
        const tag = shown[[...currentTarget.children].findIndex((element) => element.contains(target))];
        if (tag)
            setFocused(tagId(tag));
    }
    function handleKeyDown(event) {
        const { key, currentTarget } = event;
        const index = enabled.findIndex((id) => id === focused);
        const id = enabled[index];
        if (id === undefined)
            return;
        const step = STEPS[key];
        if (step !== undefined) {
            event.preventDefault();
            focusTag(currentTarget, enabled.at((index + step) % enabled.length));
        }
        else if (removable && (key === 'Delete' || key === 'Backspace')) {
            event.preventDefault();
            const ids = isSelectable && selected.includes(id) ? enabled.filter((other) => selected.includes(other)) : [id];
            const rest = enabled.filter((other) => !ids.includes(other));
            focusTag(currentTarget, rest.find((other) => enabled.indexOf(other) > index) ?? rest.at(-1));
            remove(ids);
        }
    }
    function focusTag(group, id) {
        const element = group.children[shown.findIndex((tag) => tagId(tag) === id)];
        const target = element instanceof HTMLButtonElement ? element : element?.querySelector('button');
        target?.focus();
    }
    return (_jsx("div", { role: "group", className: cn('flex flex-wrap gap-2', className), onFocus: handleFocus, onKeyDown: handleKeyDown, ...props, children: shown.map((tag) => {
            const id = tagId(tag);
            return (_jsx(Tag, { ...tag, size: size, variant: variant, disabled: disabled || tag.disabled, tabIndex: id === tabStop ? 0 : -1, selected: isSelectable && selected.includes(id), onClick: isSelectable ? () => toggle(id) : undefined, onRemove: removable ? () => remove([id]) : undefined, children: tag.label }, id));
        }) }));
}
function tagId({ id, label }) {
    return id ?? label;
}
