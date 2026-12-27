'use client';
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { Icon } from '../icon/index.js';
import { QuestProgress } from '../quest-progress/index.js';
import { QuestReward, QuestRewardBonus, QuestRewardGlow } from '../quest-reward/index.js';
import confettiImage from '../assets/quest-confetti.js';
export { QuestBarLaunchCheck, QuestBarNotice, QuestBarPlatforms, QuestBarSteps } from './quest-bar-parts.js';
const ACCEPTED_CLASS = 'border-t-2 border-dc-background-mod-subtle bg-dc-home-background bg-[linear-gradient(90deg,transparent,#cdd8ff1a)] px-3';
export function QuestBar({ defaultExpanded = false, className, ...props }) {
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [burst, setBurst] = useState(0);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const isExpanded = defaultExpanded || hovered || focused;
    const { name, state = 'available' } = props;
    return (_jsxs("section", { "aria-label": `${name} Quest`, className: cn('@container relative isolate overflow-hidden rounded-t-[8px] bg-dc-background-base-lower font-dc text-dc-text transition-shadow duration-125', isExpanded && state !== 'completed' && 'shadow-[0_-4px_10px_#0000001a,0_-2px_4px_#00000026]', className), onMouseEnter: () => {
            if (state === 'completed')
                setBurst((count) => count + 1);
            else
                timer.current = setTimeout(() => setHovered(true), 75);
        }, onMouseLeave: () => {
            clearTimeout(timer.current);
            setHovered(false);
        }, onFocus: ({ target }) => {
            if (target.matches(':focus-visible'))
                setFocused(true);
        }, onBlur: ({ currentTarget, relatedTarget }) => {
            if (!currentTarget.contains(relatedTarget))
                setFocused(false);
        }, children: [state === 'available' ? _jsx(QuestBarOffer, { expanded: isExpanded, ...props }) : _jsx(QuestBarStarted, { expanded: isExpanded, ...props }), state === 'completed' && (_jsxs("div", { "aria-hidden": true, className: "pointer-events-none absolute inset-0 z-4 overflow-hidden rounded-t-[8px] motion-reduce:hidden", children: [_jsx("div", { className: "absolute inset-0 motion-safe:animate-[dc-quest-bar-completion_2.3s_ease-in-out_both] rounded-t-[8px] bg-[linear-gradient(180deg,rgba(45,199,113,.05),rgba(45,199,113,.1))]" }), _jsx("div", { className: "absolute inset-0 motion-safe:animate-[dc-quest-bar-completion_2.3s_ease-in-out_both] rounded-t-[8px] border-y-2 border-l-2 border-dc-text-feedback-positive mask-[linear-gradient(115deg,rgba(0,0,0,.25),transparent_70%)]" }), _jsx("canvas", { ref: showConfetti, className: "absolute inset-0 size-full" })] }, burst))] }));
}
function showConfetti(canvas) {
    const ring = canvas?.closest('section')?.querySelector('[role="progressbar"]');
    const context = canvas?.getContext('2d');
    if (!canvas || !ring || !context || matchMedia('(prefers-reduced-motion: reduce)').matches)
        return;
    const sprite = new Image();
    let frame = 0;
    sprite.onload = () => {
        const bounds = canvas.getBoundingClientRect();
        const origin = ring.getBoundingClientRect();
        canvas.width = bounds.width;
        canvas.height = bounds.height;
        const particles = Array.from({ length: 100 }, () => ({
            x: origin.x - bounds.x + Math.random() * origin.width,
            y: origin.y - bounds.y + Math.random() * origin.height,
            vx: Math.random() * 40 - 20,
            vy: Math.random() * 40 - 20,
            size: 2 + Math.random(),
        }));
        const start = performance.now();
        const draw = (time) => {
            const ticks = (time - start) * 0.06;
            context.clearRect(0, 0, canvas.width, canvas.height);
            if (ticks >= 20)
                return;
            const travel = (1 - (1 - 0.166) ** ticks) / 0.166;
            context.globalAlpha = Math.min(1, 2 - ticks * 0.1);
            for (const { x, y, vx, vy, size } of particles)
                context.drawImage(sprite, x + vx * travel, y + vy * travel, size, size);
            context.globalCompositeOperation = 'source-in';
            context.globalAlpha = 1;
            context.fillStyle = '#51bc9d';
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.globalCompositeOperation = 'source-over';
            frame = requestAnimationFrame(draw);
        };
        frame = requestAnimationFrame(draw);
    };
    sprite.src = confettiImage;
    return () => {
        sprite.onload = null;
        cancelAnimationFrame(frame);
    };
}
const LOGO = 'flex h-6 max-w-[92px] items-center truncate text-[16px]/[20px] font-bold text-white [&_:is(img,svg)]:h-6 [&_:is(img,svg)]:max-w-[92px] [&_:is(img,svg)]:object-contain';
function QuestBarOffer({ expanded, name, logo, image, rewardImage, bonus, nitro, xboxGamePass, description, buttonLabel = 'Accept Quest', loading, onClick, onAction }) {
    const firstButtonRef = useRef(null);
    const wasFocused = useRef(false);
    // The button of the closed bar goes away when the bar opens.
    useLayoutEffect(() => {
        if (expanded && wasFocused.current)
            firstButtonRef.current?.focus();
        wasFocused.current = false;
    }, [expanded]);
    return (_jsxs(_Fragment, { children: [!expanded && (_jsxs("button", { type: "button", onFocus: () => (wasFocused.current = true), className: "relative flex h-[70px] w-full cursor-pointer items-center px-2 pb-0.5 text-left dc-focus-ring", children: [_jsx(QuestReward, { image: rewardImage, size: 48, learnMore: "text", className: "mr-2 rounded-[6px]" }), _jsxs("span", { className: "flex min-w-0 flex-1 flex-col items-start justify-between gap-1 @min-[270px]:flex-row @min-[270px]:items-center @min-[270px]:gap-2", children: [_jsx("span", { className: LOGO, children: logo }), _jsx("span", { className: "truncate text-[12px]/[16px] font-medium text-dc-text-overlay-light @max-[270px]:opacity-70 @min-[270px]:rounded-[24px] @min-[270px]:bg-[#00000054] @min-[270px]:px-3 @min-[270px]:py-[7px]", children: "Get Reward!" })] })] })), _jsxs("div", { className: expanded ? 'relative' : 'absolute inset-x-0 top-0 pointer-events-none', children: [_jsxs("div", { className: cn('absolute inset-0 -z-2', !expanded && 'brightness-80'), children: [_jsx("img", { className: "size-full object-cover", src: image, alt: "" }), _jsx("div", { className: "absolute inset-0 bg-linear-to-b from-transparent to-dc-background-base-low" }), bonus && nitro && _jsx(QuestRewardGlow, {})] }), !expanded && (_jsx("div", { className: "absolute inset-x-0 top-0 -z-1 h-1/2 overflow-hidden", children: _jsx("div", { className: "absolute -inset-[50px] blur-[30px] brightness-60 saturate-110", children: _jsx("img", { className: "size-full object-cover", src: image, alt: "" }) }) })), _jsxs("div", { className: expanded ? undefined : 'invisible', children: [_jsx("div", { className: "absolute inset-x-2 top-2 h-8 rounded-[8px] backdrop-blur-[10px] backdrop-brightness-75" }), expanded && _jsx("button", { ref: firstButtonRef, type: "button", "aria-label": name, className: cn(LOGO, 'dc-focus-ring absolute top-3 left-4 cursor-pointer rounded-[4px] transition-opacity duration-125 hover:opacity-80'), onClick: () => onAction?.('game'), children: logo }), _jsxs("div", { className: "absolute top-3.5 right-4 flex items-center", children: [_jsxs("button", { type: "button", onClick: () => onAction?.('promoted'), className: "flex cursor-pointer items-center gap-[3px] rounded-[4px] text-[12px]/[16px] text-dc-text-overlay-light dc-focus-ring transition-opacity duration-125 hover:opacity-80", children: ["Promoted", _jsx(Icon, { name: "circle-question", size: 12, className: "text-white" })] }), _jsx("span", { className: "ml-1.5 h-3 w-px bg-dc-opacity-white-40" }), _jsx(QuestBarMenuButton, { className: "ml-[5px] size-5 text-white opacity-100 hover:opacity-80 focus:opacity-80", onClick: () => onAction?.('menu') })] }), _jsxs("div", { className: "p-2", children: [_jsx(QuestReward, { image: rewardImage, learnMore: "text", className: "mt-[78px] mb-1 [--dc-learn-more-leading:calc(16px*4/3)]", onClick: () => onAction?.('reward') }), _jsxs("h3", { className: "mb-0.5 text-[16px]/[20px] font-medium text-dc-text-strong", children: [name, " Quest"] }), _jsxs("div", { className: "mb-0.5 flex flex-wrap items-center gap-x-2 gap-y-1", children: [_jsx("p", { className: "text-[12px]/[16px]", children: description }), bonus && _jsx(QuestRewardBonus, { value: bonus, nitro: nitro, xboxGamePass: xboxGamePass, onClick: () => onAction?.('bonus') })] }), _jsx(Button, { variant: "primary", size: "sm", loading: loading, className: "mt-2 w-full", onClick: onClick, children: buttonLabel })] })] })] })] }));
}
function QuestBarStarted({ expanded, name, rewardImage, description, state, progress = 0, progressing, connected, loading, step, availableUntil, claimBy, buttonLabel, videoPreview, children, onClick, onBack, onAction }) {
    const isCompleted = state === 'completed';
    const isOpen = expanded && !isCompleted;
    const details = connected ? `Head back to ${name} and keep your quest going.` : description;
    const summary = videoPreview ? 'Watch to earn rewards!' : progressText(progress, progressing, connected);
    return (_jsxs("div", { className: cn(ACCEPTED_CLASS, isCompleted && 'h-[148px] pt-3', !isCompleted && (isOpen ? 'pt-2.5 pb-3' : 'h-[70px] pt-3')), children: [_jsxs("div", { className: isOpen || isCompleted ? 'mb-3 flex h-[25px] items-start border-b border-dc-interactive-background-hover text-[10px]/[12px] font-medium' : 'sr-only', children: [availableUntil && _jsxs("span", { className: "flex-1 opacity-70", children: ["Available until ", availableUntil] }), _jsx(QuestBarMenuButton, { className: "ml-auto size-6 items-start justify-start text-dc-interactive-text", onClick: () => onAction?.('menu') })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(QuestProgress, { strokeWidth: 3, value: isCompleted ? 100 : progress, children: _jsx(QuestReward, { image: rewardImage, size: "100%" }) }), _jsxs("span", { className: "min-w-0 flex-1", children: [_jsx("span", { className: "block text-[14px]/[18px] font-semibold text-dc-text-strong", children: isCompleted ? 'Quest Completed!' : progressTitle(progress, step, connected) }), _jsx("span", { className: "block text-[12px]/[16px] text-dc-text-subtle", children: isCompleted ? claimBy && `Claim by ${claimBy}` : connected === false ? 'Connect your Discord Account' : isOpen ? details : summary })] })] }), isOpen && videoPreview && (_jsxs("button", { type: "button", "aria-label": "Play", className: "dc-focus-ring relative mt-3 block aspect-video w-full cursor-pointer overflow-hidden rounded-[8px] border border-[#4e50587a]", onClick: onClick, children: [_jsx("img", { className: "size-full object-cover", src: videoPreview, alt: "" }), _jsx("span", { className: "absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-white/8 backdrop-blur-[5px]", children: _jsx(Icon, { name: "play", size: 22, className: "text-white" }) })] })), isOpen && children, (isCompleted || (isOpen && (buttonLabel || onBack))) && (_jsxs("div", { className: "mt-3 flex gap-2", children: [isOpen && onBack && _jsx(Button, { variant: "secondary", size: "sm", icon: "chevron-small-left", "aria-label": "Back", onClick: onBack }), (isCompleted || buttonLabel) && _jsx(Button, { variant: !isCompleted && buttonLabel === 'View Eligible Games' ? 'secondary' : 'primary', size: "sm", loading: loading, className: "min-w-0 flex-1", onClick: onClick, children: isCompleted ? 'Claim Reward' : buttonLabel })] }))] }));
}
function progressTitle(progress, step, connected) {
    if (connected === false)
        return 'Get Connected!';
    if (connected && !progress)
        return "You're connected!";
    if (progress > 0)
        return `Quest ${Math.floor(progress)}% complete`;
    if (step === 'select-platform')
        return 'Select Platform';
    return step === 'console' ? 'Start Playing!' : 'Ready when you are...';
}
function progressText(progress, progressing, connected) {
    if (progress <= 0)
        return 'No Quest progress yet';
    if (connected)
        return 'Keep your quest going!';
    if (!progressing)
        return 'Start Playing!';
    if (progress >= 75)
        return "You're so close!";
    return progress >= 45 && progress <= 55 ? "You're halfway there!" : 'Keep it up!';
}
function QuestBarMenuButton({ className, onClick }) {
    return (_jsx("button", { type: "button", "aria-label": "Actions", className: cn('flex shrink-0 cursor-pointer items-center justify-center rounded-[4px] opacity-90 dc-focus-ring transition-opacity duration-125 hover:opacity-100 focus:opacity-100 active:opacity-70!', className), onClick: onClick, children: _jsx(Icon, { name: "more-horizontal", size: 16 }) }));
}
export function QuestBarActivity({ iconUrl, gameName, onGameClick, reward, orbs, description, buttonLabel = 'Accept Quest', loading, linkLabel, onLinkClick, onClick, className }) {
    const picture = _jsx("img", { className: "size-[50px] rounded-[8px] object-cover", src: iconUrl, alt: "" });
    return (_jsxs("section", { className: cn('overflow-hidden rounded-b-[8px] bg-dc-background-base-low p-3 font-dc only:rounded-[8px]', className), children: [_jsxs("div", { className: "mb-2.5 grid grid-cols-[auto_1fr] gap-2", children: [gameName && onGameClick ? (_jsx("button", { type: "button", "aria-label": `${gameName}, view game profile`, className: "dc-focus-ring cursor-pointer self-start rounded-[8px]", onClick: (event) => { event.stopPropagation(); onGameClick(); }, children: picture })) : picture, _jsxs("div", { className: "flex min-w-0 flex-col gap-0.5", children: [_jsxs("h3", { className: "text-[14px]/[18px] font-semibold text-dc-text-strong", children: ["Claim ", orbs && _jsx(Icon, { name: "orbs", size: 14, className: "mr-0.5 mb-[3px] inline-block align-middle" }), reward] }), _jsx("p", { className: "text-[12px]/[16px] font-medium text-dc-text-muted", children: description })] })] }), _jsxs("div", { className: "flex items-center gap-2", children: [linkLabel && _jsx(Button, { variant: "secondary", size: "sm", icon: "link-external-small", label: linkLabel, onClick: (event) => { event.stopPropagation(); onLinkClick?.(); }, onKeyPress: (event) => event.stopPropagation() }), _jsx(Button, { variant: "primary", size: "sm", loading: loading, className: "flex-1", onClick: (event) => { event.stopPropagation(); onClick?.(); }, onKeyPress: (event) => event.stopPropagation(), children: buttonLabel })] })] }));
}
