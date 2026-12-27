'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { KeyCombo } from '../key-combo/index.js';
const KEY_NAMES = { Control: 'ctrl', Meta: 'cmd', Alt: 'alt', Shift: 'shift', ' ': 'space', '+': 'plus', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Delete: 'del', Escape: 'esc' };
const MAC_SYMBOLS = { ctrl: '⌃', cmd: '⌘', meta: '⌘', alt: '⌥', shift: '⇧', space: '␣', enter: '↵', backspace: '⌫', del: '⌦', esc: '⎋', pageup: '⇞', pagedown: '⇟', up: '↑', down: '↓', left: '←', right: '→', home: '↖', end: '↘', tab: '⇥' };
const SIGN_KEYS = { 186: ';', 187: '=', 188: ',', 189: '-', 190: '.', 191: '/', 192: '`', 219: '[', 220: '\\', 221: ']', 222: "'" };
const MODIFIERS = new Set(['Control', 'Meta', 'Alt', 'Shift']);
/** Alt and Shift change the typed character: Alt+C is "ç" on a Mac. The key code stays the same. */
function readKey({ key, keyCode }) {
    const letter = String.fromCharCode(keyCode);
    const name = SIGN_KEYS[keyCode] ?? (/[A-Z0-9 ]/.test(letter) ? letter : key);
    return KEY_NAMES[name] ?? name.toLowerCase();
}
function readShortcut(event) {
    const { ctrlKey, metaKey, altKey, shiftKey, key } = event;
    const keys = [ctrlKey && 'ctrl', metaKey && 'cmd', altKey && 'alt', shiftKey && 'shift', !MODIFIERS.has(key) && readKey(event)];
    return keys.filter(Boolean).join('+');
}
function formatShortcut(shortcut, platform) {
    return shortcut.split('+').map((key) => keyLabel(key, platform)).join(' + ').toUpperCase();
}
/** The name on a Mac is its sign, also after the side in `right ctrl`. */
function keyLabel(key, platform) {
    return platform === 'mac' ? key.replace(/^(right )?(.+)$/, (_, side = '', name) => side + (MAC_SYMBOLS[name] ?? name)) : key;
}
export function KeybindRecorder({ shortcut, defaultShortcut = '', platform = 'mac', recording, keycaps, disabled, onChange, className, ...props }) {
    const [recorded, setRecorded] = useState(defaultShortcut);
    const current = shortcut ?? recorded;
    const [isStarted, setIsStarted] = useState(false);
    const [usesKeyboard, setUsesKeyboard] = useState(false);
    const isRecording = recording || isStarted;
    function change(next) {
        setRecorded(next);
        onChange?.(next);
    }
    function handleKeyDown(event) {
        if (!isStarted)
            return;
        event.preventDefault();
        event.stopPropagation();
        if (event.key === 'Escape')
            return setIsStarted(false);
        change(readShortcut(event));
        if (!MODIFIERS.has(event.key))
            setIsStarted(false);
    }
    /** A click anywhere starts and stops it. The box takes the focus, so that the keys arrive here. A click with the keyboard has no `detail`. */
    function toggle({ currentTarget, detail }) {
        if (disabled)
            return;
        currentTarget.focus();
        setUsesKeyboard(detail === 0);
        setIsStarted(!isStarted);
    }
    return (_jsxs("div", { role: "group", tabIndex: -1, className: cn('flex h-11 min-w-60 items-center rounded-[8px] border border-dc-input-border bg-dc-input-background font-dc text-[14px]/[22px] font-semibold text-dc-text-strong transition-[border,color] duration-150', usesKeyboard && isStarted ? 'outline-offset-0 focus:outline-4 focus:outline-dc-focus-ring' : 'outline-none', disabled ? 'cursor-not-allowed opacity-30' : !isRecording && 'cursor-pointer focus-within:border-dc-border-strong hover:border-dc-border-strong', isRecording && 'animate-[dc-keybind-recording_1s_ease-in_infinite] border-dc-red-400/60 text-dc-text-feedback-critical shadow-[0_0_6px_color-mix(in_srgb,var(--dc-red-400)_30%,transparent)]', className), onClick: toggle, onMouseDown: (event) => event.preventDefault(), onKeyDown: handleKeyDown, onBlur: () => setIsStarted(false), ...props, children: [_jsxs("span", { className: "flex min-w-0 flex-1 items-center overflow-hidden pl-2.5", children: [!current && !isRecording && _jsx("span", { className: "truncate text-dc-input-placeholder-text", children: "No Keybind Set" }), current && (keycaps ? _jsx(KeyCombo, { shortcut: current.split('+').map((key) => keyLabel(key, platform)).join('+'), platform: platform }) : _jsx("span", { className: "truncate", children: formatShortcut(current, platform) }))] }), keycaps ? (_jsxs("span", { className: "flex shrink-0 items-center gap-1 pr-1.5", children: [_jsx(Button, { variant: "secondary", size: "sm", icon: "keyboard", label: "Edit keybind", disabled: disabled }), _jsx(Button, { variant: "secondary", size: "sm", icon: "retry", label: "Reset to default", disabled: disabled || current === defaultShortcut, onClick: (event) => {
                            event.stopPropagation();
                            change(defaultShortcut);
                        } })] })) : (_jsx("span", { className: "shrink-0 p-1", children: _jsx(Button, { variant: isRecording ? 'danger-secondary' : 'secondary', size: "sm", disabled: disabled, children: isRecording ? 'Stop Recording' : current ? 'Edit Keybind' : 'Record Keybind' }) }))] }));
}
