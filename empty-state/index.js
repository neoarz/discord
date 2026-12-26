'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
export function EmptyState({ image, imageLight, imageWidth, imageHeight, title, actions, className, children }) {
    const imageSize = { width: imageWidth, height: imageHeight };
    return (_jsxs("div", { className: cn('mx-auto flex size-full max-w-[440px] flex-col items-center justify-center text-center font-dc text-dc-text-muted', className), children: [image && _jsx("img", { className: cn('mb-10 max-w-none shrink-0', imageLight && 'dc-light:hidden'), style: imageSize, src: image, alt: "", onError: hideFrame }, image), imageLight && _jsx("img", { className: "mb-10 hidden max-w-none shrink-0 dc-light:block", style: imageSize, src: imageLight, alt: "", onError: hideFrame }, imageLight), title && _jsx("h2", { className: "text-[20px]/[24px] font-semibold", children: title }), children != null && children !== false && _jsx("div", { className: "mt-2 text-[16px]/[20px]", children: children }), actions && _jsx("div", { className: "mt-6 flex gap-2", children: actions })] }));
}
/** A missing picture leaves an empty place, without the browser's frame. */
function hideFrame({ currentTarget }) {
    currentTarget.style.visibility = 'hidden';
}
