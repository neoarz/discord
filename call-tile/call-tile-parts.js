'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '../button/index.js';
import { DisplayName } from '../display-name/index.js';
import { tileAction } from './call-tile-frame.js';
export function CallTileName({ user, children }) {
    return _jsxs("span", { className: "truncate", children: [_jsx(DisplayName, { font: user.nameStyle?.font, className: "text-inherit", children: user.name }), children] });
}
export function CallTileHelpLink({ article, children }) {
    return _jsx("a", { href: `https://support.discord.com/hc/en-us/articles/${article}`, target: "_blank", rel: "noreferrer", onClick: tileAction(), className: "pointer-events-auto text-dc-text-link hover:underline", children: children });
}
export function CallTileMessage({ title, image, errorCode, action, onAction, children }) {
    return (_jsxs("span", { className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden p-1 text-center", children: [image && _jsx("img", { src: image, alt: "", className: "mb-4 hidden h-[88px] w-full object-contain @min-[400px]:block @min-[1000px]:h-[134px]" }), _jsx("span", { className: "mb-1 text-[16px]/[20px] font-semibold text-white", children: title }), errorCode !== undefined && _jsxs("span", { className: "text-[14px]/[18px] font-semibold text-dc-text-muted", children: ["Error: ", errorCode] }), _jsx("span", { className: errorCode === undefined ? 'text-[14px]/[18px] font-medium text-dc-primary-200' : 'text-[14px]/[18px] font-medium text-dc-primary-200 @max-[400px]:hidden', children: children }), action && _jsx(Button, { variant: "secondary", className: "pointer-events-auto mt-4 @max-[400px]:h-8 @max-[400px]:min-w-15 @max-[400px]:px-[11px] @max-[400px]:text-[14px]/[18px]", onClick: tileAction(onAction), children: action })] }));
}
