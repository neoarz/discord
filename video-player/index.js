'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AttachmentActions, AttachmentImageError } from '../attachment/index.js';
import { Icon } from '../icon/index.js';
export function VideoPlayer({ poster, width = 400, height = 225, durationSeconds, currentTime = 0, loadedTime, defaultState = 'idle', hovered, downloadable = true, children, onAction, className }) {
    const [state, setState] = useState(defaultState);
    const [popCount, setPopCount] = useState(0);
    const [failedPoster, setFailedPoster] = useState();
    if (failedPoster === poster)
        return _jsx(AttachmentImageError, { width: width, height: height, className: className });
    const isPlaying = state === 'playing';
    function setPlaying(playing) {
        setState(playing ? 'playing' : 'paused');
        if (state !== 'idle')
            setPopCount(popCount + 1);
        onAction?.({ type: playing ? 'play' : 'pause' });
    }
    return (_jsxs("div", { "data-discord-hovered": hovered || undefined, "data-discord-playing": isPlaying || undefined, className: cn('group/video relative max-w-full overflow-hidden rounded-[8px] bg-dc-background-base-lower text-white select-none', className), style: { width, aspectRatio: `${width} / ${height}` }, children: [_jsx("img", { className: "absolute inset-0 size-full object-contain", src: poster, alt: "", onError: () => setFailedPoster(poster) }), children, _jsx("div", { "data-discord-theme": "onyx", children: state === 'idle' ? (_jsx("button", { type: "button", "aria-label": "Play", className: "group/play absolute inset-0 flex cursor-pointer items-center justify-center outline-none", onClick: () => setPlaying(true), children: _jsx("span", { className: "rounded-full bg-black p-3 opacity-60 transition-opacity duration-250 group-hover/play:opacity-80 group-focus-visible/play:outline-4 group-focus-visible/play:outline-dc-focus-ring group-active/play:translate-y-px", children: _jsx(Icon, { name: "play", className: "relative left-px" }) }) })) : (_jsx(VideoPlayerControls, { className: cn('absolute inset-x-0 bottom-[-10px] box-content bg-black/60 pb-2.5', isPlaying && 'transition-transform duration-200 not-group-dc-hover/video:translate-y-full'), playing: isPlaying, currentTime: currentTime, loadedTime: loadedTime, durationSeconds: durationSeconds, fullscreen: true, showTime: width > 250, onPlayingChange: setPlaying, onAction: onAction })) }), popCount > 0 && _jsx("span", { "aria-hidden": true, className: "pointer-events-none absolute top-1/2 left-1/2 -mt-6 -ml-6 animate-dc-media-pop rounded-full bg-black/60 p-3 opacity-0", children: _jsx(Icon, { name: isPlaying ? 'play' : 'pause', size: 24 }) }, popCount), downloadable && _jsx(AttachmentActions, { visual: true, className: "group-dc-hover/video:opacity-100 group-has-[[data-discord-volume-open]]/video:hidden", onAction: () => onAction?.({ type: 'download' }) })] }));
}
export function VideoPlayerControls({ playing, currentTime, loadedTime = 0, durationSeconds, fullscreen, showTime = true, onPlayingChange, onAction, className }) {
    const [seek, setSeek] = useState();
    if (seek && seek.from !== currentTime)
        setSeek(undefined);
    const time = seek?.time ?? currentTime;
    const isEnded = durationSeconds !== undefined && time >= durationSeconds;
    const total = formatMediaTime(durationSeconds);
    return (_jsxs("div", { className: cn('flex h-8 w-full items-center', className), children: [playing ? (_jsx(ControlButton, { label: "Pause", className: "mr-2 last:mr-0", onClick: () => onPlayingChange(false), children: _jsx(Icon, { name: "pause" }) })) : (_jsx(ControlButton, { label: isEnded ? 'Play again' : 'Play', className: "mr-2 last:mr-0", onClick: () => onPlayingChange(true), children: isEnded ? _jsx(ReplayIcon, {}) : _jsx(Icon, { name: "play" }) })), showTime && (_jsxs("span", { className: "m-1 shrink-0 font-dc-mono text-[12px]/[12px] font-medium whitespace-nowrap text-white", children: [formatMediaTime(durationSeconds === undefined ? undefined : time).padStart(total.length, '0'), _jsx("span", { className: "mx-0.5", children: "/" }), total] })), _jsx(TimeLine, { time: time, loadedTime: loadedTime, duration: durationSeconds ?? 0, onSeek: (value) => {
                    setSeek({ from: currentTime, time: value });
                    onAction?.({ type: 'seek', time: value });
                } }), _jsx(VideoPlayerVolume, { sliderClassName: "left-2", buttonClassName: CONTROL_CLASS, onChange: (volume) => onAction?.({ type: 'volume', volume }) }), fullscreen && _jsx(ControlButton, { label: "Full screen", onClick: () => onAction?.({ type: 'fullscreen' }), children: _jsx(Icon, { name: "fullscreen-enter" }) })] }));
}
const CONTROL_CLASS = 'dc-focus-ring block shrink-0 cursor-pointer rounded-[4px] p-1 text-dc-interactive-text-active hover:text-white active:translate-y-px';
function ControlButton({ label, className, ...props }) {
    return _jsx("button", { type: "button", "aria-label": label, className: cn(CONTROL_CLASS, className), ...props });
}
function TimeLine({ time, loadedTime, duration, onSeek }) {
    const [preview, setPreview] = useState(0);
    const progress = duration > 0 ? Math.min(time / duration, 1) : 0;
    return (_jsxs("span", { className: "group/line relative mx-[7px] flex h-full min-w-0 flex-1 items-center", onPointerMove: ({ currentTarget, clientX }) => {
            const { left, width } = currentTarget.getBoundingClientRect();
            setPreview(Math.min(1, Math.max(0, (clientX - left) / width)));
        }, children: [_jsxs("span", { className: "relative h-1.5 w-full rounded-[3px] group-has-[:focus-visible]/line:outline-2 group-has-[:focus-visible]/line:outline-dc-focus-ring group-hover/line:shadow-[0_1px_1px_#00000047]", children: [_jsx("span", { className: "absolute inset-y-0 -inset-x-[3px] rounded-[3px] bg-[#c9cace]/30" }), loadedTime > 0 && duration > 0 && _jsx("span", { className: "absolute inset-y-0 -left-[3px] rounded-[3px] bg-white/30", style: { width: `calc(6px + ${Math.min(loadedTime / duration, 1) * 100}%)` } }), _jsx("span", { className: "absolute inset-y-0 -left-[3px] rounded-[3px] bg-white/30 opacity-0 group-hover/line:opacity-100", style: { width: `calc(6px + ${preview * 100}%)` } }), _jsx("span", { className: "absolute inset-y-0 -left-[3px] rounded-[3px] bg-dc-brand-500", style: { width: `calc(6px + ${progress * 100}%)` }, children: _jsx("span", { className: "absolute top-1/2 right-[-2px] size-2.5 -translate-y-1/2 scale-0 rounded-full bg-dc-brand-560 transition-transform duration-250 group-hover/line:scale-100 group-has-active/line:scale-100" }) }), _jsx("span", { className: "absolute -top-7 -translate-x-1/2 rounded-[3px] bg-black px-2 text-[12px]/[18px] font-semibold whitespace-nowrap text-dc-primary-100 opacity-0 transition-opacity duration-200 ease-out before:absolute before:top-full before:left-1/2 before:-ml-[5px] before:border-[5px] before:border-transparent before:border-t-black group-hover/line:opacity-100 group-has-active/line:opacity-100", style: { left: `${preview * 100}%` }, children: formatMediaTime(duration * preview) })] }), _jsx("input", { type: "range", "aria-label": "Seek", min: 0, max: duration, step: 0.01, value: time, className: "absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none", onChange: ({ currentTarget }) => onSeek(currentTarget.valueAsNumber) })] }));
}
const LEAVE_DELAY = 150;
const VOLUME_STEP = 0.05;
export function VideoPlayerVolume({ defaultVolume = 1, open, className, buttonClassName, sliderClassName, onChange }) {
    const [volume, setVolume] = useState(defaultVolume);
    const [isMuted, setIsMuted] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isDragged, setIsDragged] = useState(false);
    const [isAdjusted, setIsAdjusted] = useState(false);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const heard = isMuted ? 0 : volume;
    const icon = heard === 0 ? 'voice-x' : heard < 0.5 ? 'voice-low' : 'voice-normal';
    function change(next) {
        setVolume(Math.min(1, Math.max(0, next)));
        setIsMuted(next <= 0);
        onChange?.(Math.min(1, Math.max(0, next)));
    }
    function adjust(event) {
        if (event.key === 'Escape')
            setIsAdjusted(false);
        else if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')
            return;
        // The first press only opens the slider.
        else if (isAdjusted)
            change(volume + (event.key === 'ArrowUp' ? VOLUME_STEP : -VOLUME_STEP));
        else
            setIsAdjusted(true);
        event.preventDefault();
        event.stopPropagation();
    }
    return (_jsxs("span", { className: cn('relative block shrink-0', className), onPointerEnter: () => { clearTimeout(timer.current); setIsHovered(true); }, onPointerLeave: () => { clearTimeout(timer.current); timer.current = setTimeout(() => setIsHovered(false), LEAVE_DELAY); }, onBlur: () => setIsAdjusted(false), onKeyDown: adjust, children: [(open || isHovered || isDragged || isAdjusted) && (_jsxs("span", { "data-discord-volume-open": true, className: cn('group/slider absolute bottom-full z-2 mb-1 block rounded-[8px] bg-black/68 px-1 py-[5px]', sliderClassName), children: [_jsx("span", { className: "relative block h-[78px] w-1.5 rounded-[3px] bg-[#c9cace]/30", children: _jsx("span", { className: "absolute inset-x-0 bottom-0 rounded-[3px] bg-[#5865f2]", style: { height: `calc(6px + (100% - 6px) * ${heard})` }, children: _jsx("span", { className: "absolute top-[-2px] left-1/2 size-2.5 -translate-x-1/2 scale-0 rounded-full bg-[#4654c0] transition-transform duration-250 group-hover/slider:scale-100" }) }) }), _jsx("input", { type: "range", "aria-label": "Control volume", tabIndex: -1, min: 0, max: 1, step: "any", value: heard, className: "absolute top-2 left-0 m-0 h-[72px] w-full cursor-pointer opacity-0 [direction:rtl] [writing-mode:vertical-lr]", onChange: ({ currentTarget }) => change(currentTarget.valueAsNumber), onPointerDown: () => setIsDragged(true), onPointerUp: () => setIsDragged(false), onPointerCancel: () => setIsDragged(false) })] })), _jsx("button", { type: "button", "aria-label": "Control volume", className: buttonClassName, onClick: () => { setIsMuted(!isMuted); onChange?.(isMuted ? volume : 0); }, children: _jsx(Icon, { name: icon, size: 24 }) })] }));
}
export function formatMediaTime(seconds) {
    if (seconds === undefined)
        return '-:--';
    const whole = Math.floor(seconds);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
function ReplayIcon() {
    return _jsx("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, children: _jsx("path", { d: "M12,5 L12,1 L7,6 L12,11 L12,7 C15.31,7 18,9.69 18,13 C18,16.31 15.31,19 12,19 C8.69,19 6,16.31 6,13 L4,13 C4,17.42 7.58,21 12,21 C16.42,21 20,17.42 20,13 C20,8.58 16.42,5 12,5 L12,5 Z" }) });
}
