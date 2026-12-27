'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const MIN_HEIGHT = 100;
export function TagInput({ value, defaultValue = [], invalidValues = [], errors, maxValues, placeholder, disabled, onChange, onBlur, onKeyDown, onPaste, className, ...props }) {
    const [state, setState] = useState({ words: defaultValue, draft: '', selected: [] });
    const { draft, selected } = state;
    const words = value ?? state.words;
    const [height, setHeight] = useState(MIN_HEIGHT);
    const [editing, setEditing] = useState();
    const box = useRef(null);
    const undo = useRef([]);
    const redo = useRef([]);
    const isLocked = disabled || props.readOnly;
    const filled = words.some((word) => !word.trim()) ? words.filter((word) => word.trim()) : words;
    function focus() {
        box.current?.querySelector('[data-tag-draft]')?.focus();
    }
    function apply(next) {
        setState(next);
        if (next.words !== words)
            onChange?.(next.words);
    }
    function change(next, text = draft, selection = []) {
        undo.current.push({ words, draft, selected });
        redo.current = [];
        apply({ words: next, draft: text, selected: selection });
    }
    function restore(back) {
        const previous = (back ? undo : redo).current.pop();
        if (!previous)
            return;
        (back ? redo : undo).current.push({ words, draft, selected });
        apply(previous);
        focus();
    }
    function handlePaste(event) {
        onPaste?.(event);
        if (event.defaultPrevented || isLocked)
            return;
        const lines = event.clipboardData.getData('text').replaceAll('\x10', '\n').split(/[\n\t\r\f\v]/).map((line) => line.trim()).filter(Boolean);
        if (lines.length < 2)
            return;
        event.preventDefault();
        event.stopPropagation();
        change([...words, ...lines]);
    }
    function handleKeyDown(event) {
        onKeyDown?.(event);
        if (isLocked || event.defaultPrevented || event.nativeEvent.isComposing)
            return;
        const mod = event.metaKey || event.ctrlKey;
        const { key, currentTarget } = event;
        if (mod && (key === 'z' || key === 'y'))
            restore(key === 'z');
        else if (mod && key === 'a' && words.length && (!draft.trim() || currentTarget.selectionStart !== currentTarget.selectionEnd)) {
            change(words, draft, words);
        }
        else if (key === 'Escape' && selected.length)
            change(words);
        else if ((key === 'Enter' || key === 'Tab') && draft.trim())
            change([...words, draft], '');
        else if (key === 'Backspace' && selected.length)
            change(words.filter((word) => !selected.includes(word)));
        else if (key === 'Backspace' && !draft.trim() && words.length)
            change(words.slice(0, -1), words.at(-1));
        else
            return;
        event.preventDefault();
        event.stopPropagation();
    }
    function resize({ currentTarget, clientY, pointerId, buttons, type }) {
        if (buttons !== 1)
            return;
        if (type === 'pointerdown')
            currentTarget.setPointerCapture(pointerId);
        const top = currentTarget.parentElement?.getBoundingClientRect().top ?? 0;
        setHeight(Math.max(MIN_HEIGHT, clientY - top));
    }
    return (_jsxs("div", { ref: box, style: { minHeight: height }, className: cn('relative block w-full cursor-text rounded-[4px] border border-dc-background-surface-high bg-dc-background-base-lowest p-2 font-dc-mono text-[12px]/[16px] text-dc-text has-disabled:cursor-not-allowed has-disabled:opacity-50', className), onClick: () => { if (selected.length)
            change(words); focus(); }, children: [_jsxs("span", { className: "flex flex-col items-start gap-1", children: [words.map((word, index) => (_jsx(TagWord, { word: word, disabled: disabled, readOnly: props.readOnly, selected: selected.includes(word), editing: index === editing, invalid: invalidValues.includes(word), error: errors?.[word], showError: editing === undefined && index === words.length - 1, onSelect: () => {
                            focus();
                            change(filled, draft, selected.includes(word) ? selected.filter((other) => other !== word) : [...selected, word]);
                        }, onStart: () => {
                            setEditing(index);
                            if (selected.length)
                                change(words);
                        }, onEdit: (next) => change(words.map((other, i) => i === index ? next : other)), onFinish: () => {
                            setEditing(undefined);
                            if (filled !== words)
                                change(filled);
                        }, onRemove: () => {
                            focus();
                            change(words.filter((other, i) => i !== index && other.trim()));
                        }, focus: focus }, index))), _jsx("input", { "data-tag-draft": true, value: draft, placeholder: words.length === 0 ? placeholder : undefined, disabled: disabled, className: cn('w-full min-w-[100px] border-2 border-transparent bg-transparent p-[3px] outline-none placeholder:text-dc-input-placeholder-text placeholder:opacity-100', editing !== undefined && 'opacity-0'), onChange: ({ currentTarget }) => change(words, currentTarget.value), onKeyDown: handleKeyDown, onPaste: handlePaste, onBlur: (event) => {
                            onBlur?.(event);
                            if (!isLocked && draft.trim())
                                change([...words, draft], '');
                        }, ...props })] }), _jsx("span", { className: "absolute inset-x-0 bottom-0 z-1 h-2 cursor-ns-resize touch-none", onPointerDown: resize, onPointerMove: resize }), maxValues !== undefined && _jsx("span", { className: "absolute right-[7px] bottom-[7px] font-dc text-dc-text-muted", children: `${words.length}/${maxValues}` })] }));
}
function TagWord({ word, disabled, readOnly, selected, editing, invalid, error, showError, onSelect, onStart, onEdit, onFinish, onRemove, focus }) {
    const [hovered, setHovered] = useState(false);
    const [expired, setExpired] = useState(false);
    const locked = disabled || readOnly;
    const marked = !editing && (error || invalid);
    const offset = error?.offset ?? 0;
    const end = offset + (error?.length ?? word.length);
    const isLong = end > 70;
    useEffect(() => {
        if (!showError || !error?.message)
            return;
        const timer = setTimeout(() => setExpired(true), 5000);
        return () => clearTimeout(timer);
    }, [showError, error?.message, word]);
    const part = _jsx("span", { className: cn(marked ? 'bg-dc-background-feedback-mod-critical' : selected && 'bg-dc-interactive-background-selected'), children: word.slice(offset, end) });
    const label = error && (isLong ? _jsxs(_Fragment, { children: [error.message, " ", _jsx("span", { className: "bg-dc-background-feedback-mod-critical p-0.5 font-dc-mono text-[11px]", children: word.slice(offset, end) })] }) : error.message);
    const explain = (target) => _jsx(Tooltip, { ariaHidden: true, side: isLong ? 'left' : 'top', open: editing || hovered || (showError && !expired), label: label, children: target });
    const text = (_jsxs("span", { className: cn('pointer-events-none block truncate', editing && 'opacity-0', (selected || marked) && 'text-dc-interactive-text-active'), children: [word.slice(0, offset), error && !isLong ? explain(part) : part, word.slice(end)] }));
    return (_jsxs("span", { className: cn('relative flex max-w-[min(100%,524px)] items-center rounded-[8px] border-2 border-transparent bg-dc-background-mod-subtle transition-colors duration-100 ease-in-out', !editing && 'motion-safe:animate-[dc-tag-edited_.2s_ease-in-out]', marked && 'border-dc-background-feedback-mod-critical bg-dc-background-surface-high', selected && 'bg-dc-interactive-background-selected', selected && marked && 'border-dc-text-feedback-critical', editing && 'bg-transparent'), onMouseEnter: () => setHovered(true), onMouseLeave: () => setHovered(false), onClick: (event) => event.stopPropagation(), children: [_jsxs("span", { className: "relative min-w-0 overflow-hidden p-1", children: [_jsx("input", { type: "text", "aria-label": word, "aria-invalid": Boolean(error || invalid), value: word, disabled: disabled, readOnly: readOnly, className: cn('absolute inset-0 size-full bg-transparent p-1 outline-none', !editing && 'opacity-0'), onMouseDown: (event) => {
                            if (!locked && (event.metaKey || event.ctrlKey)) {
                                event.preventDefault();
                                onSelect();
                            }
                        }, onFocus: () => {
                            if (!locked)
                                onStart();
                        }, onChange: (event) => onEdit(event.currentTarget.value), onKeyDown: (event) => {
                            if (locked || event.nativeEvent.isComposing || (event.key === 'Tab' && event.shiftKey))
                                return;
                            if (event.key !== 'Enter' && event.key !== 'Tab' && !(event.key === 'Backspace' && !word.trim()))
                                return;
                            event.preventDefault();
                            event.stopPropagation();
                            focus();
                        }, onBlur: () => {
                            if (!editing)
                                return;
                            setExpired(false);
                            onFinish();
                        } }), error && isLong ? explain(text) : text] }), !editing && (_jsx("button", { type: "button", "aria-label": "Remove", disabled: locked, className: "flex shrink-0 cursor-pointer items-center self-stretch rounded-[4px] px-[3px] text-dc-text -outline-offset-2 outline-dc-border-focus focus-visible:outline-2", onMouseDown: (event) => event.preventDefault(), onClick: onRemove, children: _jsx(Icon, { name: "x-small", size: 12 }) }))] }));
}
