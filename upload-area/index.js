'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from '../utils.js';
import { FileIcon } from '../file-icon/index.js';
import crossImage from '../assets/upload-area/cross.js';
import lightImage from '../assets/upload-area/light.js';
import popImage from '../assets/upload-area/pop.js';
import sparkleImage from '../assets/upload-area/sparkle.js';
const ICONS = [
    { name: 'notes.txt', contentType: undefined, side: -1 },
    { name: 'main.ts', contentType: undefined, side: 1 },
    { name: 'photo.png', contentType: 'image/png', side: 0 },
];
const SPRITES = [
    { image: 'sparkle', delay: 0, className: '-right-[15px] -bottom-10' },
    { image: 'sparkle', delay: 1.2, className: '-top-[67px] right-3' },
    { image: 'light', delay: 0.4, className: 'top-6 -right-[35px]' },
    { image: 'light', delay: 0.61, className: '-top-8 -left-2.5' },
    { image: 'cross', delay: 0.56, className: 'right-[100px] -bottom-[35px]' },
    { image: 'cross', delay: 0.8, className: 'bottom-[50px] -left-[70px]' },
    { image: 'pop', delay: 0.7, className: '-bottom-10 left-[50px]' },
];
const STRIPS = {
    sparkle: { src: sparkleImage, size: 43, width: 774, last: -731, animation: '1.5s steps(17, start)' },
    pop: { src: popImage, size: 24, width: 840, last: -816, animation: '2.91667s steps(34, start)' },
    light: { src: lightImage, size: 20, width: 620, last: -600, animation: '2.58333s steps(30, start)' },
    cross: { src: crossImage, size: 25, width: 625, last: -600, animation: '2.08333s steps(23, start)' },
};
export function UploadArea({ destination = '#general', instant, title = instant ? 'Insta Upload Mode!' : _jsxs(_Fragment, { children: ["Upload to ", _jsx("strong", { className: "font-bold", children: destination })] }), description = 'You can add comments before uploading.\nHold shift to upload directly.', className, ...props }) {
    return (_jsx("div", { className: cn('pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/80 font-dc text-white', className), ...props, children: _jsxs("div", { className: "relative isolate flex h-[170px] w-[310px]", children: [SPRITES.map(({ image, delay, className: place }) => {
                    const { src, size, width, last, animation } = STRIPS[image];
                    const style = { '--last-frame': `${last}px`, width: size, height: size, backgroundImage: `url("${src}")`, backgroundSize: `${width}px ${size}px`, backgroundPosition: last, animation: `dc-upload-sprite ${animation} ${delay}s infinite forwards` };
                    return _jsx("span", { "aria-hidden": true, className: cn('absolute z-1 block opacity-95 motion-reduce:hidden', place), style: style }, `${image} ${delay}`);
                }), _jsx("div", { className: "absolute -inset-2.5 -z-1 rounded-[10px] bg-dc-brand-500 motion-safe:animate-[dc-upload-box_0.8s_ease] motion-reduce:inset-0" }), _jsxs("div", { className: "flex flex-1 flex-col items-center justify-center rounded-[6px] border-2 border-dashed border-dc-opacity-white-40", children: [_jsx("div", { "aria-hidden": true, className: "relative h-[60px] w-[100px]", children: ICONS.map(({ name, contentType, side }) => {
                                const style = { '--side': side };
                                return (_jsx("span", { className: cn('absolute inset-x-0', side === 0 ? '-top-20' : '-top-[70px]'), children: _jsx("span", { className: cn('flex h-[130px] transform-[translate(calc(var(--side)*44px),-6px)_rotate(calc(var(--side)*30deg))] items-center justify-center motion-safe:animate-[dc-upload-icon_0.8s_ease]', side === 0 && 'opacity-100!'), style: style, children: _jsx("span", { className: cn('flex', side === 0 && 'drop-shadow-[0_0_48px_rgb(88_101_242/0.5)]'), children: _jsx(FileIcon, { name: name, contentType: contentType, size: "lg" }) }) }) }, name));
                            }) }), _jsx("div", { className: "w-full animate-[dc-upload-text_1s_ease_0.175s_both] px-2 text-center text-[22px]/[1] font-bold", children: title }), _jsx("div", { className: "mt-1 animate-[dc-upload-text_1.25s_ease_0.185s_both] px-2 text-center text-[12px]/[16px] whitespace-pre-wrap", children: description })] })] }) }));
}
