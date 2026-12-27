'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
import { formatMediaTime, VideoPlayerVolume } from '../video-player/index.js';
const BAR_STEP = 6;
const BAR_WIDTH = 2;
const HEIGHT = 32;
const MIN_WIDTH = 40;
const MAX_WIDTH = 294;
const LONGEST_SECONDS = 45;
const PLAYBACK_RATES = [0.75, 1, 1.5, 2];
export function VoiceMessage({ waveform, durationSeconds, currentTime = 0, defaultPlaying = false, onAction, className }) {
    const [isPlaying, setIsPlaying] = useState(defaultPlaying);
    const [rate, setRate] = useState(1);
    const [seek, setSeek] = useState();
    if (seek && seek.from !== currentTime)
        setSeek(undefined);
    const time = seek?.from === currentTime ? seek.time : currentTime;
    const ended = durationSeconds !== undefined && durationSeconds > 0 && time >= durationSeconds;
    if (ended && isPlaying)
        setIsPlaying(false);
    const [reset, setReset] = useState(false);
    if (!ended && reset)
        setReset(false);
    useEffect(() => {
        if (!ended)
            return;
        const timer = setTimeout(() => setReset(true), 500);
        return () => clearTimeout(timer);
    }, [ended]);
    const isStarted = !(reset && ended) && (isPlaying || time > 0 || seek !== undefined);
    const nextRate = PLAYBACK_RATES[(PLAYBACK_RATES.findIndex((value) => value === rate) + 1) % PLAYBACK_RATES.length] ?? 1;
    return (_jsxs("div", { role: "region", "aria-label": "Voice Message", "data-discord-nonvisual": true, "data-discord-playing": isPlaying || undefined, className: cn('group/voice relative [[data-discord-app-components]>&]:mt-2 [[data-discord-app-components]>[data-discord-nonvisual]+&]:mt-1 flex w-fit max-w-full min-w-0 items-center gap-3 rounded-[24px] bg-dc-background-mod-subtle p-3 transition-[background-color] duration-200 ease-in-out', className), children: [_jsx("span", { className: "absolute inset-0 overflow-hidden rounded-[24px] border border-dc-border-subtle", children: _jsx("span", { className: "absolute top-1/2 left-6 aspect-square w-0 -translate-1/2 rounded-full bg-[#505ddb] ease-in-out group-data-discord-playing/voice:w-[200%] motion-safe:transition-[width] motion-safe:duration-200 motion-reduce:w-[200%] motion-reduce:opacity-0 motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:group-data-discord-playing/voice:opacity-100" }) }), _jsx("button", { type: "button", "aria-label": isPlaying ? 'Pause voice message' : 'Play voice message', className: cn('dc-focus-ring relative -my-1 -ml-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full select-none active:scale-[.875]', isPlaying
                    ? 'bg-white text-[#5865f2] active:bg-[#8ca0fd]'
                    : 'bg-[linear-gradient(151.11deg,#6374f4_16.55%,#4654c0_104.36%)] text-white hover:bg-[linear-gradient(151.11deg,#7487f8_17.78%,#6374f4_82.22%)] active:bg-[linear-gradient(#0003,#0003),linear-gradient(151.11deg,#6374f4_16.55%,#4654c0_104.36%)] active:text-[#8ca0fd] dc-light:bg-[linear-gradient(151.11deg,#7487f8,#5865f2)] dc-light:hover:bg-[linear-gradient(135deg,#8ca0fd,#7487f8)]'), onClick: () => {
                    if (ended) {
                        setSeek({ from: currentTime, time: 0 });
                        onAction?.({ type: 'seek', time: 0 });
                    }
                    setIsPlaying(!isPlaying);
                    onAction?.({ type: isPlaying ? 'pause' : 'play' });
                }, children: _jsx(Icon, { name: isPlaying ? 'pause' : 'play', size: 18 }) }), _jsx(VoiceMessageWaveform, { waveform: waveform, className: "-my-1", durationSeconds: durationSeconds ?? 0, progress: isStarted && durationSeconds ? time / durationSeconds : undefined, playing: isPlaying, onSeek: (progress) => {
                    if (durationSeconds === undefined)
                        return;
                    setSeek({ from: currentTime, time: progress * durationSeconds });
                    onAction?.({ type: 'seek', time: progress * durationSeconds });
                } }), _jsx("span", { className: "relative shrink-0 text-[14px]/[18px] text-dc-interactive-text tabular-nums transition-colors duration-200 ease-in-out select-none group-data-discord-playing/voice:text-white", children: durationSeconds === undefined ? '--:--' : formatMediaTime(Math.max(0, Math.ceil(durationSeconds - (isStarted ? time : 0)))) }), _jsx("button", { type: "button", "aria-label": `Change playback speed. Current speed is ${rate}x`, className: "dc-focus-ring group/rate relative cursor-pointer rounded-[4px] py-1 select-none", onClick: () => {
                    setRate(nextRate);
                    onAction?.({ type: 'speed', rate: nextRate });
                }, children: _jsxs("span", { className: "block w-8 rounded-[4px] bg-dc-background-mod-subtle text-center text-[12px]/[16px] font-semibold text-dc-interactive-text transition-[background-color,color] duration-200 ease-in group-hover/rate:transition-none group-hover/rate:bg-dc-interactive-background-hover group-hover/rate:text-dc-interactive-text-active group-data-discord-playing/voice:bg-dc-interactive-background-active group-data-discord-playing/voice:text-[#dbe2ff] group-data-discord-playing/voice:group-hover/rate:bg-dc-interactive-background-hover group-data-discord-playing/voice:group-hover/rate:text-white", children: [String(rate).replace(/^0/, ''), "X"] }) }), _jsx(VideoPlayerVolume, { onChange: (volume) => onAction?.({ type: 'volume', volume }), sliderClassName: "left-1", buttonClassName: "dc-focus-ring block cursor-pointer rounded-[4px] text-dc-interactive-text transition-[color] duration-200 ease-in-out hover:text-dc-interactive-text-hover hover:transition-none active:text-dc-interactive-text-active group-data-discord-playing/voice:text-[#dbe2ff] group-data-discord-playing/voice:hover:text-white group-data-discord-playing/voice:active:text-[#dbe2ff]" })] }));
}
export function VoiceMessageWaveform({ waveform, mode, durationSeconds, progress, playing, onSeek, onDraggingChange, className }) {
    const ref = useRef(null);
    const preferredWidth = durationSeconds === undefined ? undefined : waveformWidth(durationSeconds);
    const [width, setWidth] = useState(preferredWidth ?? MAX_WIDTH);
    useLayoutEffect(() => {
        const element = ref.current;
        if (!element)
            return;
        const observer = new ResizeObserver(([entry]) => entry && setWidth(entry.contentRect.width));
        observer.observe(element);
        return () => observer.disconnect();
    }, []);
    const bars = resample(waveform, Math.floor((width + BAR_STEP - BAR_WIDTH) / BAR_STEP), mode);
    const played = progress === undefined ? bars.length : Math.round(progress * bars.length);
    return (_jsxs("span", { className: cn('relative block min-w-0 rounded-[4px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-dc-focus-ring', className), style: { width: preferredWidth ?? '100%' }, children: [_jsxs("svg", { ref: ref, className: "block w-full", height: HEIGHT, "aria-hidden": true, children: [bars.map((value, index) => {
                        const height = 22 * value + 2;
                        return (_jsx("rect", { x: index * BAR_STEP, y: (HEIGHT - height) / 2, width: BAR_WIDTH, height: height, rx: BAR_WIDTH / 2, className: index < played ? playedClass(playing, progress !== undefined) : playing ? 'fill-[#6c7ff6]' : 'fill-dc-background-mod-muted' }, index));
                    }), !mode && !playing && bars.map((value, index) => {
                        if (index < played || value <= 0.1)
                            return null;
                        const height = 24 * (value - 0.1);
                        return _jsx("rect", { x: index * BAR_STEP, y: (HEIGHT - height) / 2, width: BAR_WIDTH, height: height, rx: BAR_WIDTH / 2, className: "fill-dc-background-mod-muted" }, index);
                    })] }), onSeek && (_jsx("input", { type: "range", "aria-label": "Seek", min: 0, max: 1, step: 0.001, value: progress ?? 0, className: "absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none", onPointerDown: () => onDraggingChange?.(true), onPointerUp: () => onDraggingChange?.(false), onPointerCancel: () => onDraggingChange?.(false), onChange: ({ currentTarget }) => onSeek(currentTarget.valueAsNumber) }))] }));
}
function playedClass(playing, isStarted) {
    if (playing)
        return 'fill-white';
    return isStarted ? 'fill-dc-interactive-text-active' : 'fill-dc-interactive-text';
}
function waveformWidth(seconds) {
    const share = (Math.min(Math.max(seconds, 0.5), LONGEST_SECONDS) - 0.5) / (LONGEST_SECONDS - 0.5);
    const width = MIN_WIDTH + share * (MAX_WIDTH - MIN_WIDTH);
    return BAR_STEP * Math.floor((width + BAR_STEP - BAR_WIDTH) / BAR_STEP) - (BAR_STEP - BAR_WIDTH);
}
function resample(values, count, mode) {
    if (mode === 'recording')
        return Array.from({ length: count }, (_, index) => values[values.length - count + index] ?? 0);
    if (mode === 'fluid' && values.length < count) {
        if (values.length < 2)
            return Array.from({ length: count }, () => values[0] ?? 0);
        return Array.from({ length: count }, (_, index) => {
            const position = index * (values.length - 1) / (count - 1);
            const left = Math.floor(position);
            const start = values[left] ?? 0;
            return start + ((values[left + 1] ?? start) - start) * (position - left);
        });
    }
    if (values.length <= count)
        return [...values, ...Array.from({ length: count - values.length }, () => 0)];
    const step = values.length / Math.max(count, 1);
    return Array.from({ length: Math.max(count, 0) }, (_, index) => {
        const group = values.slice(Math.round(index * step), Math.round((index + 1) * step));
        return group.reduce((sum, value) => sum + value, 0) / group.length;
    });
}
