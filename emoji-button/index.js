'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
const FACE_COUNT = 77;
const FACES_IN_ROW = 20;
const SMILE = 50;
const SIZE = 18;
function facePosition(face) {
    const position = `${-(face % FACES_IN_ROW) * SIZE}px ${-Math.floor(face / FACES_IN_ROW) * SIZE}px`;
    return { backgroundPosition: position, maskPosition: position };
}
const FACE_CLASS = 'absolute inset-0 bg-size-[360px_72px] mask-size-[360px_72px]';
export function EmojiButton({ label = 'Select emoji', open, hovered, face: firstFace = SMILE, className, onMouseEnter, ...props }) {
    const [face, setFace] = useState(firstFace);
    return (_jsx("button", { type: "button", "aria-label": label, "aria-haspopup": "dialog", "aria-expanded": open, "data-discord-hovered": hovered || undefined, className: cn('dc-focus-ring group/emoji flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-dc-interactive-text transition-colors duration-200 dc-hover:bg-dc-interactive-background-selected', className), onMouseEnter: (event) => {
            if (!open)
                setFace(Math.floor(FACE_COUNT * Math.random()));
            onMouseEnter?.(event);
        }, ...props, children: _jsxs("span", { className: "relative block size-[18px] transition-[scale] duration-150 group-dc-hover/emoji:scale-[1.14] group-aria-expanded/emoji:scale-[1.14]", children: [_jsx("span", { className: cn(FACE_CLASS, "bg-(image:--dc-image-emoji-button) opacity-0 group-dc-hover/emoji:opacity-100 group-aria-expanded/emoji:opacity-100"), style: facePosition(face) }), _jsx("span", { className: cn(FACE_CLASS, "bg-current mask-(image:--dc-image-emoji-button-mask) group-dc-hover/emoji:opacity-0 group-aria-expanded/emoji:opacity-0"), style: facePosition(face) })] }) }));
}
