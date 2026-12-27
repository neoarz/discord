'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { useAnimatedImage } from '../avatar/index.js';
export const NAMEPLATE_COLORS = {
    crimson: ['#900007', '#e7040f'],
    berry: ['#893a99', '#b11fcf'],
    sky: ['#0080b7', '#56ccff'],
    teal: ['#086460', '#7deed7'],
    forest: ['#2d5401', '#6aa624'],
    'bubble-gum': ['#dc3e97', '#f957b3'],
    violet: ['#730bc8', '#972fed'],
    cobalt: ['#0131c2', '#4278ff'],
    clover: ['#047b20', '#63cd5a'],
    lemon: ['#f6cd12', '#fed400'],
    white: ['#ffffff', '#ffffff'],
    black: ['#000000', '#000000'],
};
const LIST_BACKGROUND = 'linear-gradient(90deg, transparent, rgb(from var(--dc-nameplate) r g b / 0.08) 20%, rgb(from var(--dc-nameplate) r g b / 0.08) 50%, rgb(from var(--dc-nameplate) r g b / var(--dc-nameplate-end)))';
const PROFILE_BACKGROUND = 'linear-gradient(90deg, rgb(from var(--dc-nameplate) r g b / var(--dc-nameplate-start)), rgb(from var(--dc-nameplate) r g b / var(--dc-nameplate-end)))';
/** Fills the row it is in, which must be `relative` and `isolate`. */
export function Nameplate({ color = 'cobalt', image, movingImage, type = 'list', nameWidth, selected, hovered, className }) {
    const [dark, light] = NAMEPLATE_COLORS[color];
    const colors = { '--dc-nameplate-dark': dark, '--dc-nameplate-light': light };
    const artwork = useAnimatedImage(image, hovered || selected ? movingImage : undefined);
    const isList = type === 'list' || type === 'direct-message';
    const fadeEnd = nameWidth !== undefined && isList ? nameWidth + (type === 'list' ? 10 : -5) : undefined;
    return (_jsxs("span", { "aria-hidden": true, className: cn('pointer-events-none absolute top-0 left-0 -z-1 size-full overflow-hidden rounded-[inherit] [--dc-nameplate:var(--dc-nameplate-dark)] dc-light:[--dc-nameplate:var(--dc-nameplate-light)]', isList ? '[--dc-nameplate-end:0.2]' : '[--dc-nameplate-end:0.4] dc-light:[--dc-nameplate-end:0.3]', type === 'preview' ? '[--dc-nameplate-start:0.2]' : '[--dc-nameplate-start:0.1]', type === 'list' && hovered && '[--dc-nameplate-end:0.3]', isList && selected && '[--dc-nameplate-end:0.5]', type === 'account' && '-top-px h-[calc(100%+2px)] w-[calc(100%+1px)]', className), style: colors, children: [_jsx("span", { className: "absolute inset-0", style: { background: isList ? LIST_BACKGROUND : PROFILE_BACKGROUND } }), artwork && (_jsx("span", { className: "absolute inset-0", style: { maskImage: fadeEnd === undefined ? undefined : `linear-gradient(to right, rgb(0 0 0 / 0.3) ${fadeEnd}px, #000 ${fadeEnd + 50}px)` }, children: _jsx("img", { className: cn('absolute right-0 h-full w-auto max-w-none object-right opacity-60 transition-opacity duration-300 ease-in-out', type === 'direct-message' && hovered && 'opacity-40', isList && selected && 'opacity-90', type === 'profile' && (hovered ? 'opacity-100' : 'opacity-80'), type === 'account' && 'opacity-40', type === 'preview' && 'opacity-100'), src: artwork, alt: "" }) }))] }));
}
