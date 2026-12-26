'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { ICON_PATHS } from './icon-paths.js';
export const ICON_NAMES = Object.keys(ICON_PATHS).filter(isIconName);
export function isIconName(name) {
    return Object.hasOwn(ICON_PATHS, name);
}
/** Icons with a color of their own. A text color in `className` replaces it. */
const OWN_COLORS = {
    'apple-brand-light': 'text-white',
    'battlenet-brand': 'text-[#009ae5]',
    'bluesky-brand': 'text-[#0085ff]',
    'connection-fine': 'text-dc-icon-feedback-positive',
    'connection-average': 'text-dc-icon-feedback-warning',
    'connection-bad': 'text-dc-icon-feedback-critical',
    'crunchyroll-brand-light': 'text-[#f78b24]',
    'epic-games-brand-dark': 'text-black',
    'experimental-graph-major-negative': 'text-dc-icon-feedback-critical',
    'experimental-graph-major-positive': 'text-dc-icon-feedback-positive',
    'experimental-web-badge': 'text-dc-icon-muted',
    'itch-brand': 'text-[#fa5c5c]',
    'league-of-legends-brand': 'text-[#cea146]',
    'mastodon-brand': 'text-black',
    'riot-games-brand': 'text-[#d22a36]',
    'roblox-brand-dark': 'text-black',
    'spotify-brand': 'text-[#1ed760]',
    'steam-brand-dark': 'text-[#231f20]',
    'steam-brand-light': 'text-white',
    subscription: 'text-dc-icon-strong',
    'x-neutral': 'text-[#4e5058]',
};
const WITH_CIRCLE = new Set(['circle-check', 'circle-error', 'circle-information', 'circle-minus', 'circle-play', 'circle-plus', 'circle-question', 'circle-x']);
export function Icon({ name, size = 24, secondaryColor, className, ...props }) {
    const signColor = name === 'experimental-web-badge' ? (secondaryColor ?? '#fff') : undefined;
    const paths = ICON_PATHS[name];
    return (_jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, className: cn(OWN_COLORS[name], className), ...props, children: [secondaryColor && WITH_CIRCLE.has(name) && _jsx("circle", { cx: "12", cy: "12", r: "10", fill: secondaryColor }), paths.map((path, index) => {
                if (typeof path === 'string')
                    return _jsx("path", { d: path, fill: index > 0 ? signColor : undefined }, index);
                const isEvenOdd = 'evenodd' in path;
                return _jsx("path", { d: isEvenOdd ? path.evenodd : path.d, fillRule: isEvenOdd ? 'evenodd' : undefined, fill: path.fill, fillOpacity: path.opacity }, index);
            })] }));
}
export function IconCircleCheck({ size = 24, className }) {
    return (_jsxs("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, className: className, children: [_jsx("circle", { cx: "12", cy: "12", r: "10", className: "fill-white" }), _jsx("path", { d: ICON_PATHS['circle-check'][0].evenodd, fillRule: "evenodd" })] }));
}
