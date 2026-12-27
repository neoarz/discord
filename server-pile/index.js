'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { ServerIcon } from '../server-icon/index.js';
import { Tooltip } from '../tooltip/index.js';
const SIZES = {
    16: { overlap: 3, more: 'text-[10px]/[12px] font-semibold' },
    20: { overlap: 4, more: 'text-[10px]/[12px] font-semibold' },
    24: { overlap: 5, more: 'text-[12px]/[16px] font-medium' },
};
const ICON_PATH = 'M0 0.464C0 0.301585 0 0.220377 0.0316081 0.158343C0.0594114 0.103776 0.103776 0.0594114 0.158343 0.0316081C0.220377 0 0.301585 0 0.464 0H0.536C0.698415 0 0.779623 0 0.841657 0.0316081C0.896224 0.0594114 0.940589 0.103776 0.968392 0.158343C1 0.220377 1 0.301585 1 0.464V0.536C1 0.698415 1 0.779623 0.968392 0.841657C0.940589 0.896224 0.896224 0.940589 0.841657 0.968392C0.779623 1 0.698415 1 0.536 1H0.464C0.301585 1 0.220377 1 0.158343 0.968392C0.103776 0.940589 0.0594114 0.896224 0.0316081 0.841657C0 0.779623 0 0.698415 0 0.536V0.464Z';
function svgMask(content) {
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" preserveAspectRatio="none">${content}</svg>`)}") center / 100% 100%`;
}
const ICON_MASK = svgMask(`<path d="${ICON_PATH}"/>`);
function notchedMask(size, overlap) {
    return svgMask(`<mask id="a"><path fill="#fff" d="${ICON_PATH}"/><path stroke="#000" stroke-width="${4 / size}" stroke-linejoin="round" transform="translate(${(size - overlap) / size})" d="${ICON_PATH}"/></mask><path mask="url(#a)" d="${ICON_PATH}"/>`);
}
export function ServerPile({ servers, max = 3, size = 24, showCount = true, showNames = true, onSelect, countLabel, className, ...props }) {
    const { overlap, more } = SIZES[size];
    const hasCount = showCount && servers.length > max;
    const shown = servers.slice(0, Math.max(0, hasCount ? max - 1 : max));
    const rest = servers.length - shown.length;
    const label = rest > 99 ? '>99' : `+${rest}`;
    return (_jsxs("span", { className: cn('flex items-center font-dc', className), ...props, children: [shown.map((server, index) => {
                const { name, image } = server;
                const isLast = index === shown.length - 1 && !hasCount;
                return (_jsx(Tooltip, { label: showNames ? name : undefined, children: _jsx(Part, { label: name, onClick: onSelect && (() => onSelect(server)), className: "shrink-0", style: { marginRight: isLast ? 0 : -overlap }, children: _jsx(ServerIcon, { name: name, src: image, size: size, style: { mask: isLast ? ICON_MASK : notchedMask(size, overlap) } }) }) }, name));
            }), hasCount && (_jsx(Tooltip, { label: countLabel, children: _jsx(Part, { onClick: onSelect && (() => onSelect()), className: cn('flex shrink-0 items-center justify-center bg-dc-background-base-lowest text-dc-interactive-text', onSelect && 'hover:text-dc-interactive-text-hover', more), style: { width: label.length > 2 ? size + 8 : size, height: size, mask: ICON_MASK }, children: label }) }))] }));
}
function Part({ label, onClick, className, ...props }) {
    if (!onClick)
        return _jsx("span", { className: className, ...props });
    return _jsx("button", { type: "button", "aria-label": label, className: cn('dc-focus-ring cursor-pointer', className), onClick: onClick, ...props });
}
