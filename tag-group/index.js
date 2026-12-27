'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useImperativeHandle, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Tag } from '../tag/index.js';
const STEPS = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
export function TagGroup({ tags, size, variant, value, defaultValue, multiple, disabled, onSelect, removable, onRemove, className, onFocus, onKeyDown, ref, ...props }) {
    const [picked, setPicked] = useState([defaultValue ?? []].flat());
    const selected = value === undefined ? picked : [value].flat();
    const [removed, setRemoved] = useState([]);
    const [focused, setFocused] = useState();
    const range = useRef(undefined);
    const groupRef = useRef(null);
    useImperativeHandle(ref, () => groupRef.current, []);
    const isSelectable = value !== undefined || defaultValue !== undefined || multiple || Boolean(onSelect);
    // Once a removed tag has left `tags`, it can be added again.
    const hidden = removed.filter((id) => tags.some((tag) => tagId(tag) === id));
    if (hidden.length < removed.length)
        setRemoved(hidden);
    const shown = tags.filter((tag) => !removed.includes(tagId(tag)));
    const enabled = shown.filter((tag) => !disabled && !tag.disabled).map(tagId);
    const tabStop = focused !== undefined && enabled.includes(focused) ? focused : enabled[0];
    function select(next) {
        if (value === undefined)
            setPicked(next);
        onSelect?.(next);
    }
    function toggle(id) {
        const others = multiple ? selected.filter((other) => other !== id) : [];
        if (selected.includes(id))
            return select(others);
        range.current = { start: id, end: id };
        select([...others, id]);
    }
    function between(start, end) {
        const ids = shown.map(tagId);
        const [first = 0, last = 0] = [ids.indexOf(start), ids.indexOf(end)].sort((a, b) => a - b);
        return first < 0 ? [] : ids.slice(first, last + 1);
    }
    function extend(id) {
        const start = range.current?.start ?? id;
        const old = between(start, range.current?.end ?? id);
        const added = between(start, id).filter((other) => enabled.includes(other));
        range.current = { start, end: id };
        select([...selected.filter((other) => !old.includes(other) && !added.includes(other)), ...added]);
    }
    function pick(id, hasShift) {
        if (multiple && hasShift)
            extend(id);
        else
            toggle(id);
    }
    function focusTag(id) {
        const group = groupRef.current;
        if (!group)
            return;
        const row = group.children[shown.findIndex((tag) => tagId(tag) === id)];
        if (row instanceof HTMLElement)
            row.focus();
        else
            group.focus();
    }
    function remove(id, ids) {
        const rest = enabled.filter((other) => !ids.includes(other));
        const next = rest.find((other) => enabled.indexOf(other) > enabled.indexOf(id)) ?? rest.at(-1);
        if (range.current && ids.includes(range.current.start))
            range.current = undefined;
        focusTag(next);
        setRemoved([...removed, ...ids]);
        if (ids.some((item) => selected.includes(item)))
            select(selected.filter((item) => !ids.includes(item)));
        for (const item of ids)
            onRemove?.(item);
    }
    function handleFocus(event) {
        onFocus?.(event);
        const { currentTarget, target } = event;
        const tag = shown[[...currentTarget.children].findIndex((element) => element.contains(target))];
        if (tag)
            setFocused(tagId(tag));
    }
    function handleKeyDown(event) {
        onKeyDown?.(event);
        if (event.defaultPrevented || tabStop === undefined)
            return;
        const { key, shiftKey, ctrlKey, metaKey } = event;
        const index = enabled.indexOf(tabStop);
        const step = STEPS[key];
        const next = key === 'Home' ? enabled[0] : key === 'End' ? enabled.at(-1) : step === undefined ? undefined : enabled.at((index + step) % enabled.length);
        if (next !== undefined) {
            if (shiftKey && multiple && (step !== undefined || ctrlKey || metaKey))
                extend(next);
            focusTag(next);
        }
        else if (multiple && (ctrlKey || metaKey) && key.toLowerCase() === 'a') {
            range.current = undefined;
            select(enabled);
        }
        else if (isSelectable && key === 'Escape' && selected.length) {
            range.current = undefined;
            select([]);
        }
        else if (isSelectable && (key === ' ' || key === 'Enter') && !(event.target instanceof HTMLButtonElement)) {
            if (!event.repeat)
                pick(tabStop, shiftKey);
        }
        else if (removable && (key === 'Delete' || key === 'Backspace')) {
            const ids = isSelectable && selected.includes(tabStop) ? enabled.filter((other) => selected.includes(other)) : [tabStop];
            remove(tabStop, ids);
        }
        else
            return;
        event.preventDefault();
    }
    return (_jsx("div", { ref: groupRef, role: shown.length ? 'grid' : 'group', "aria-multiselectable": multiple, tabIndex: !shown.length && !disabled ? 0 : -1, className: cn('flex flex-wrap gap-2', className), onFocus: handleFocus, onKeyDown: handleKeyDown, ...props, children: shown.map((tag) => {
            const id = tagId(tag);
            return (_jsx(Tag, { ...tag, role: "row", size: size, variant: variant, disabled: disabled || tag.disabled, tabIndex: disabled || tag.disabled ? undefined : id === tabStop ? 0 : -1, selected: isSelectable && selected.includes(id), onClick: isSelectable ? ({ shiftKey }) => pick(id, shiftKey) : undefined, onRemove: removable ? () => remove(id, [id]) : undefined, children: tag.label }, id));
        }) }));
}
function tagId({ id, label }) {
    return id ?? label;
}
