'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Icon } from '../icon/index.js';
import { Sticker } from '../sticker/index.js';
/** The stickers you chose while there was already text in the box. Pass them to `attachments`. */
export function ChatBoxStickers({ stickers, onRemove }) {
    return (_jsxs(_Fragment, { children: [_jsx("div", { className: "flex gap-1 pt-2.5 pb-[13px] pl-4", children: stickers.map((sticker) => (_jsxs("div", { className: "relative", children: [_jsx(Sticker, { ...sticker, size: 48 }), _jsx("button", { type: "button", "aria-label": `Remove attached ${sticker.name} sticker from message`, className: "dc-focus-ring absolute top-0 -right-1 z-1 cursor-pointer rounded-full bg-dc-channel-text-area-background text-dc-interactive-text hover:text-dc-interactive-text-hover", onClick: () => onRemove?.(sticker.name), children: _jsx(Icon, { name: "circle-x", size: 16 }) })] }, sticker.name))) }), _jsx("div", { className: "ml-4 border-t border-dc-border-subtle" })] }));
}
