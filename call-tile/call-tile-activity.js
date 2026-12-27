'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { AvatarPile } from '../avatar-pile/index.js';
import { Button } from '../button/index.js';
import { CallTileFrame, tileAction } from './call-tile-frame.js';
export function CallTileActivity({ name, image, users, onJoin, ...props }) {
    const others = users.length - 1;
    const people = others > 0 ? `${users[0]?.name} & ${others} ${others === 1 ? 'other' : 'others'}` : `${users[0]?.name} is playing`;
    const pile = { users, max: 4, showNames: true };
    return (_jsx(CallTileFrame, { "aria-label": `Call tile, activity, ${name}`, center: (_jsxs("span", { className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-[8px] bg-dc-opacity-black-60 text-center", children: [users.length > 0 && (_jsxs(_Fragment, { children: [_jsx(AvatarPile, { ...pile, size: 56, className: "[@container(width<=400px)]:hidden" }), _jsx(AvatarPile, { ...pile, size: 32, className: "hidden [@container(300px<width<=400px)]:flex" }), _jsx(AvatarPile, { ...pile, size: 24, className: "[@container(width>300px)]:hidden" }), _jsx("span", { className: "mt-1 text-[14px]/[18px] text-dc-text [@container(width<=300px)]:hidden [@container(width<=400px)]:text-[12px]/[16px]", children: people })] })), _jsx("span", { className: "my-1 text-[32px]/[40px] font-bold text-white [@container(300px<width<=400px)]:text-[20px]/[24px] [@container(width<=300px)]:text-[14px]/[18px]", children: name }), onJoin && _jsx(Button, { variant: "overlay-primary", className: "pointer-events-auto mt-1 [@container(width<=400px)]:h-8 [@container(width<=400px)]:min-w-15 [@container(width<=400px)]:px-[11px] [@container(width<=400px)]:text-[14px]/[18px]", onClick: tileAction(onJoin), children: "Join Activity" })] })), ...props, children: _jsx("img", { src: image, alt: "", className: "size-full object-cover" }) }));
}
