'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useState } from 'react';
import { cn } from '../utils.js';
import { SERVER_TAG_BADGES } from './server-tag-badges.js';
export function ServerTag({ name, badge, badgeColors, image, size = 'sm', muted, className, onClick, onKeyDown, ...props }) {
    const [failedImage, setFailedImage] = useState();
    return (_jsx("span", { role: onClick ? 'button' : undefined, tabIndex: onClick ? 0 : undefined, onClick: onClick, onKeyDown: onClick ? (event) => {
            onKeyDown?.(event);
            if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' '))
                return;
            event.preventDefault();
            event.currentTarget.click();
        } : onKeyDown, className: cn('relative -mt-0.5 inline-flex shrink-0 items-center rounded-[4px] bg-dc-background-mod-strong px-1 align-middle font-dc text-[12px]/[16px] font-semibold text-dc-text select-none', onClick && 'dc-focus-ring cursor-pointer transition-[background] duration-100 ease-[ease-in-out] hover:bg-dc-background-mod-muted', size === 'md' && 'mt-0 h-6 font-normal rounded-[8px] border border-dc-border-muted bg-dc-background-mod-subtle px-2', size === 'md' && onClick && 'transition-colors duration-50 ease-in hover:bg-dc-background-mod-strong hover:duration-150 hover:ease-out', muted && 'opacity-30', className), ...props, children: _jsxs("span", { className: "flex max-w-[70px] items-center overflow-hidden whitespace-nowrap", children: [image && failedImage !== image && _jsx("img", { className: "mr-0.5 size-3.5 shrink-0", src: image, alt: "", onError: () => setFailedImage(image) }), badge && !image && _jsx(ServerTagBadgeIcon, { badge: badge, colors: badgeColors }), _jsxs("span", { className: "sr-only", children: ["Server Tag: ", name] }), _jsx("span", { "aria-hidden": true, children: name })] }) }));
}
function ServerTagBadgeIcon({ badge, colors }) {
    const gradient = useId();
    const drawing = SERVER_TAG_BADGES[badge];
    const primary = shadesOf(drawing.primary, colors?.[0]);
    const secondary = shadesOf(drawing.secondary ?? [], colors?.[1]);
    const colorOf = (fill) => {
        if (fill === 'gradient')
            return `url(#${gradient})`;
        if (fill.startsWith('p'))
            return primary[Number(fill.slice(1))];
        if (fill.startsWith('s'))
            return secondary[Number(fill.slice(1))];
        return fill;
    };
    return (_jsxs("svg", { "aria-hidden": true, viewBox: "0 0 16 16", className: "mr-0.5 size-3.5 shrink-0", children: [drawing.paths.map(([fill, d, extras], index) => _jsx("path", { d: d, fill: colorOf(fill), ...extras }, index)), drawing.paths.some(([fill]) => fill === 'gradient') && (_jsxs("radialGradient", { id: gradient, cx: "0.75", cy: "0.5", r: "1", fx: "0.75", fy: "0.5", children: [_jsx("stop", { stopColor: primary[1], offset: "30%" }), _jsx("stop", { stopColor: secondary[1], offset: "70%" })] }))] }));
}
function shadesOf(shades, tint) {
    if (!tint)
        return shades.map(([color]) => color);
    if (!/^#[\da-f]{6}$/i.test(tint))
        return shades.map(() => '#000');
    const channels = [1, 3, 5].map((start) => parseInt(tint.slice(start, start + 2), 16));
    const luminance = luminanceOf(channels);
    return shades.map(([, own, base, weight]) => withLuminance(channels, (own * base + luminance * weight) / (base + weight)));
}
function luminanceOf(channels) {
    const [red = 0, green = 0, blue = 0] = channels.map((channel) => {
        const value = channel / 255;
        return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}
function withLuminance(channels, luminance) {
    const goal = luminanceOf(channels) > luminance ? 0 : 255;
    let low = 0;
    let high = 1;
    let mixed = channels;
    for (let step = 0; step < 20; step++) {
        const amount = (low + high) / 2;
        mixed = channels.map((channel) => channel + (goal - channel) * amount);
        const isPastGoal = goal === 0 ? luminanceOf(mixed) < luminance : luminanceOf(mixed) > luminance;
        if (isPastGoal)
            high = amount;
        else
            low = amount;
    }
    return `rgb(${mixed.map(Math.round).join(' ')})`;
}
