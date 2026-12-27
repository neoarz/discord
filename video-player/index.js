'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { AttachmentActions, AttachmentAltButton, AttachmentImageError, AttachmentLoading } from '../attachment/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
/** The host supplies the clock. Keep a seek visible until that clock moves. */
export function useMediaPlayback(initial, currentTime, duration, onAction) {
    const [state, setState] = useState(initial);
    const [seek, setSeek] = useState();
    if (seek && seek.from !== currentTime)
        setSeek(undefined);
    const time = seek?.from === currentTime ? seek.time : currentTime;
    const ended = duration !== undefined && duration > 0 && time >= duration;
    if (ended && state === 'playing')
        setState('paused');
    function act(action) {
        if (action.type === 'seek')
            setSeek({ from: currentTime, time: action.time });
        onAction?.(action);
    }
    function setPlaying(playing) {
        if (playing && ended)
            act({ type: 'seek', time: 0 });
        setState(playing ? 'playing' : 'paused');
        onAction?.({ type: playing ? 'play' : 'pause' });
    }
    function onKeyDown(event) {
        if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey)
            return;
        const { key, target } = event;
        if (target instanceof Element && (target.closest('a, [data-discord-volume-open]') || (key === ' ' && target.closest('button'))))
            return;
        if (key === ' ')
            setPlaying(state !== 'playing');
        else if (duration && (key === 'ArrowRight' || key === 'ArrowLeft')) {
            act({ type: 'seek', time: Math.max(0, Math.min(duration, time + (key === 'ArrowRight' ? 5 : -5))) });
        }
        else if (duration && /^[0-9]$/.test(key)) {
            act({ type: 'seek', time: duration * Number(key) / 10 });
            setState('playing');
            if (state !== 'playing')
                onAction?.({ type: 'play' });
        }
        else
            return;
        event.preventDefault();
        event.stopPropagation();
    }
    return { state, time, ended, setPlaying, onKeyDown, act };
}
export function VideoPlayer({ poster, description, showAlt, clip, width = 400, height = 225, durationSeconds, currentTime = 0, loadedTime, defaultState = 'idle', hovered, downloadable = true, children, onAction, className }) {
    const playback = useMediaPlayback(defaultState, currentTime, durationSeconds, onAction);
    const { state, time, onKeyDown, act } = playback;
    const sound = useClipSound(act);
    const [loadedPoster, setLoadedPoster] = useState();
    const [active, setActive] = useState(false);
    const [dragging, setDragging] = useState(false);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const [popCount, setPopCount] = useState(0);
    const [previous, setPrevious] = useState(state);
    if (state !== previous) {
        setPrevious(state);
        if (clip || previous !== 'idle')
            setPopCount(popCount + 1);
    }
    const [failedPoster, setFailedPoster] = useState();
    if (failedPoster === poster)
        return _jsx(AttachmentImageError, { alt: description || "Video", width: width, height: height, className: className });
    const isPlaying = state === 'playing';
    const away = !hovered && !active && !dragging;
    const hidden = isPlaying && away;
    const hideControls = clip ? !hovered && !dragging && !playback.ended && (!isPlaying || !active) : hidden;
    function wake() {
        setActive(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setActive(false), 3000);
    }
    function setPlaying(playing) {
        playback.setPlaying(playing);
        wake();
    }
    function handleKey(event) {
        if (!clip) {
            onKeyDown(event);
            if (event.defaultPrevented)
                wake();
            return;
        }
        if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey)
            return;
        const { key, target } = event;
        if (key === ' ' && target instanceof Element && target.closest('button'))
            return;
        if (key === 'k' || key === ' ')
            setPlaying(!isPlaying);
        else if (key === 'f')
            act({ type: 'fullscreen' });
        else if (key === 'm')
            sound.toggle();
        else if (durationSeconds && ['j', 'l', 'ArrowRight', 'ArrowLeft'].includes(key)) {
            const delta = key === 'j' || key === 'ArrowLeft' ? -10 : 10;
            act({ type: 'seek', time: Math.max(0, Math.min(durationSeconds, time + delta)) });
        }
        else
            return;
        event.preventDefault();
        event.stopPropagation();
        wake();
    }
    return (_jsxs("div", { role: "group", tabIndex: 0, "aria-label": description || 'Video', "data-discord-hidden": hidden || undefined, "data-discord-hovered": hovered || undefined, onKeyDown: handleKey, onPointerMove: wake, onPointerEnter: wake, onPointerLeave: () => setActive(false), onPointerDown: (event) => {
            if (event.target instanceof HTMLInputElement) {
                event.target.setPointerCapture(event.pointerId);
                setDragging(true);
            }
        }, onLostPointerCapture: () => { setDragging(false); wake(); }, "data-discord-playing": isPlaying || undefined, className: cn('dc-focus-ring group/video relative max-w-full overflow-hidden rounded-[8px] bg-dc-background-base-lower text-white select-none', className), style: { width, aspectRatio: `${width} / ${height}` }, children: [_jsx("img", { className: "absolute inset-0 size-full object-contain", src: poster, alt: description || 'Video', onLoad: () => setLoadedPoster(poster), onError: () => setFailedPoster(poster) }), state !== 'idle' && _jsx("button", { type: "button", tabIndex: -1, "aria-hidden": true, className: "absolute inset-0 cursor-default", onClick: () => setPlaying(!isPlaying) }), children, _jsx("div", { "data-discord-theme": "onyx", children: state === 'idle' ? (_jsx("button", { type: "button", "aria-label": "Play", className: "group/play absolute inset-0 flex cursor-pointer items-center justify-center outline-none", onClick: () => setPlaying(true), children: _jsx("span", { className: "rounded-full bg-black p-3 opacity-60 transition-opacity duration-250 group-hover/play:opacity-80 group-focus-visible/play:outline-4 group-focus-visible/play:outline-dc-focus-ring group-active/play:translate-y-px", children: _jsx(Icon, { name: "play", className: "relative left-px" }) }) })) : (_jsx(VideoPlayerControls, { className: cn('absolute inset-x-0', clip ? 'bottom-0' : 'bottom-[-10px] box-content bg-black/60 pb-2.5', (clip || isPlaying) && 'transition-[transform,opacity] duration-200', hideControls && (clip ? 'pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100' : 'translate-y-full has-[:focus-visible]:translate-y-0'), clip && !isPlaying && 'group-hover/video:pointer-events-auto group-hover/video:opacity-100'), clip: clip ? sound : undefined, downloadable: downloadable, playing: isPlaying, currentTime: time, loadedTime: loadedTime, durationSeconds: durationSeconds, fullscreen: true, showTime: width > 250, onPlayingChange: setPlaying, onAction: act })) }), popCount > 0 && _jsx("span", { "aria-hidden": true, className: cn('pointer-events-none absolute top-1/2 left-1/2 rounded-full bg-black/60 p-3 opacity-0', clip ? '-translate-1/2 motion-safe:animate-[dc-clip-pop_1s]' : '-mt-[23px] -ml-[23px] animate-dc-media-pop'), children: _jsx(Icon, { name: isPlaying ? 'play' : 'pause', size: 24 }) }, popCount), loadedPoster !== poster && _jsx(AttachmentLoading, {}, poster), description && showAlt && _jsx(AttachmentAltButton, { className: cn('top-1 bottom-auto', hidden && 'opacity-0 hover:opacity-100 focus:opacity-100'), children: description }), downloadable && !clip && _jsx(AttachmentActions, { visual: true, className: "group-dc-hover/video:opacity-100", onAction: () => onAction?.({ type: 'download' }) })] }));
}
export function VideoPlayerControls({ clip, downloadable = true, playing, currentTime, loadedTime = 0, durationSeconds, fullscreen, showTime = true, onPlayingChange, onAction, className }) {
    const [seek, setSeek] = useState();
    if (seek && seek.from !== currentTime)
        setSeek(undefined);
    const time = seek?.from === currentTime ? seek.time : currentTime;
    const isEnded = durationSeconds !== undefined && durationSeconds > 0 && time >= durationSeconds;
    const total = formatMediaTime(durationSeconds);
    const [remaining, setRemaining] = useState(false);
    const isPlaying = playing && !isEnded;
    function seekTo(value) {
        setSeek({ from: currentTime, time: value });
        onAction?.({ type: 'seek', time: value });
    }
    if (clip)
        return (_jsxs("div", { className: cn('isolate flex h-16 w-full items-center gap-4 px-5', CLIP_SPRING, className), children: [_jsx("span", { className: "pointer-events-none absolute inset-x-0 bottom-0 -z-1 h-[121px] bg-[linear-gradient(180deg,transparent,rgba(0,0,0,.68)_45%,rgba(0,0,0,.92))]" }), _jsx(TimeLine, { clip: true, time: time, loadedTime: loadedTime, duration: durationSeconds ?? 0, onSeek: seekTo }), _jsx(ClipButton, { label: isPlaying ? 'Pause' : isEnded ? 'Play again' : 'Play', shortcut: "k", onClick: () => onPlayingChange(!isPlaying), children: isEnded ? _jsx(ReplayIcon, { size: 24 }) : _jsx(Icon, { name: isPlaying ? 'pause' : 'play' }) }), _jsx(ClipVolume, { ...clip }), _jsx("button", { type: "button", className: "dc-focus-ring -ml-[5px] h-6 cursor-pointer font-[Roboto,Helvetica_Neue,Arial,sans-serif] text-[14px]/[18px] text-white tabular-nums", onClick: () => setRemaining(!remaining), children: remaining && durationSeconds !== undefined ? `-${formatMediaTime(Math.max(0, durationSeconds - time))}` : formatMediaTime(time) }), _jsx("span", { className: "flex-1" }), downloadable && _jsx(ClipButton, { label: "Download", onClick: () => onAction?.({ type: 'download' }), children: _jsx(Icon, { name: "download" }) }), fullscreen && _jsx(ClipButton, { label: "Toggle full screen", shortcut: "f", onClick: () => onAction?.({ type: 'fullscreen' }), children: _jsx(Icon, { name: "fullscreen-enter" }) })] }));
    return (_jsxs("div", { className: cn('flex h-8 w-full items-center', className), children: [isPlaying ? (_jsx(ControlButton, { label: "Pause", className: "mr-2 last:mr-0", onClick: () => onPlayingChange(false), children: _jsx(Icon, { name: "pause" }) })) : (_jsx(ControlButton, { label: isEnded ? 'Play again' : 'Play', className: "mr-2 last:mr-0", onClick: () => onPlayingChange(true), children: isEnded ? _jsx(ReplayIcon, {}) : _jsx(Icon, { name: "play" }) })), showTime && (_jsxs("span", { className: "m-1 shrink-0 font-dc-mono text-[12px]/[12px] font-medium whitespace-nowrap text-white", children: [formatMediaTime(durationSeconds === undefined ? undefined : time).padStart(total.length, '0'), _jsx("span", { className: "mx-0.5", children: "/" }), total] })), _jsx(TimeLine, { time: time, loadedTime: loadedTime, duration: durationSeconds ?? 0, onSeek: seekTo }), _jsx(VideoPlayerVolume, { sliderClassName: "left-2", buttonClassName: CONTROL_CLASS, onChange: (volume) => onAction?.({ type: 'volume', volume }) }), fullscreen && _jsx(Tooltip, { label: "Full Screen", children: _jsx(ControlButton, { label: "Full screen", onClick: () => onAction?.({ type: 'fullscreen' }), children: _jsx(Icon, { name: "fullscreen-enter" }) }) })] }));
}
const CLIP_SPRING = '[--dc-clip-spring:linear(0,0.00508_1%,0.02111_2.1%,0.04883_3.3%,0.08833_4.6%,0.13142_5.8%,0.18324_7.1%,0.48034_13.9%,0.55807_15.8%,0.62269_17.5%,0.6919_19.5%,0.75326_21.5%,0.80671_23.5%,0.85247_25.5%,0.89618_27.8%,0.93123_30.1%,0.96072_32.6%,0.9833_35.2%,1.0001_38%,1.01135_41%,1.01793_44.4%,1.02007_48.4%,1.00268_74.6%,1)]';
const CLIP_BUTTON = 'dc-focus-ring grid size-6 shrink-0 cursor-pointer place-items-center rounded-[8px] text-white hover:bg-[radial-gradient(ellipse_at_center,var(--dc-opacity-blurple-16),transparent_75%)] motion-safe:[transition:background_150ms_ease-out,transform_598ms_var(--dc-clip-spring)] motion-safe:hover:transform-[translateY(-1px)] motion-safe:active:transform-[scale(.94)]';
function ClipButton({ label, shortcut, ...props }) {
    return (_jsx(Tooltip, { label: label, shortcut: shortcut, delay: 1500, ariaHidden: true, children: _jsx("button", { type: "button", "aria-label": label, className: CLIP_BUTTON, ...props }) }));
}
const CONTROL_CLASS = 'dc-focus-ring block shrink-0 cursor-pointer rounded-[4px] p-1 text-dc-interactive-text-active hover:text-white active:translate-y-px';
function ControlButton({ label, className, ...props }) {
    return _jsx("button", { type: "button", "aria-label": label, className: cn(CONTROL_CLASS, className), ...props });
}
const WAVES = [
    ['M14 12Q14 10.2 12.5 9', 'M14 12Q14 13.8 12.5 15'],
    ['M17.5 12Q17.5 8.5 15 6.5', 'M17.5 12Q17.5 15.5 15 17.5'],
    ['M21 12Q21 7 17.5 4', 'M21 12Q21 17 17.5 20'],
];
function useClipSound(onAction) {
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    const heard = muted ? 0 : volume;
    function change(value) {
        setVolume(value);
        setMuted(value === 0);
        onAction({ type: 'volume', volume: value });
    }
    function toggle() {
        if (!heard)
            return change(volume || 0.3);
        setMuted(true);
        onAction({ type: 'volume', volume: 0 });
    }
    return { heard, change, toggle };
}
function ClipVolume({ heard, change, toggle }) {
    return (_jsxs("span", { className: "group/volume flex min-w-0 items-center", onKeyDown: (event) => {
            if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key))
                return;
            event.preventDefault();
            const step = event.key === 'ArrowUp' || event.key === 'ArrowRight' ? Math.floor(heard * 10) + 1 : Math.ceil(heard * 10) - 1;
            change(Math.min(1, Math.max(0, step / 10)));
        }, children: [_jsx(ClipButton, { label: heard ? 'Mute' : 'Unmute', shortcut: "m", onClick: toggle, children: _jsxs("svg", { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true, children: [_jsx("path", { fill: "currentColor", d: "M10 4.5a.75.75 0 0 1 1.25.56v13.88a.75.75 0 0 1-1.25.56L5.5 16H3a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1h2.5L10 4.5Z" }), _jsxs("g", { stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", children: [WAVES.map((paths, index) => {
                                    const opacity = Math.min(1, Math.max(0, heard * 3 - index));
                                    return paths.map((path) => _jsx("path", { d: path, pathLength: 1, opacity: opacity, strokeDasharray: 1, strokeDashoffset: 1 - opacity, className: "motion-safe:transition-[opacity,stroke-dashoffset] duration-[598ms] ease-(--dc-clip-spring)" }, path));
                                }), _jsx("path", { d: "m15 9 6 6m-6 0 6-6", opacity: heard ? 0 : 1, className: "motion-safe:transition-opacity duration-[598ms] ease-(--dc-clip-spring)" })] })] }) }), _jsxs("span", { className: "relative ml-1.5 flex h-6 w-0 min-w-0 items-center opacity-0 transition-[width,opacity] group-focus-within/volume:w-25 group-focus-within/volume:opacity-100 group-hover/volume:w-25 group-hover/volume:opacity-100", children: [_jsxs("span", { className: "relative h-1 w-full rounded-full bg-dc-opacity-blurple-24 shadow-[inset_0_0_0_1px_var(--dc-opacity-blurple-24)]", children: [_jsx("span", { className: "absolute inset-y-0 left-0 rounded-full bg-dc-background-brand", style: { width: `${heard * 100}%` } }), _jsx("span", { className: "absolute inset-x-[5px] top-1/2", children: _jsx("span", { className: "absolute size-4 -translate-1/2 rounded-full border border-dc-background-brand bg-white shadow-[0_0_0_2px_var(--dc-opacity-blurple-32),var(--dc-shadow-low)]", style: { left: `${heard * 100}%` } }) })] }), _jsx("input", { type: "range", "aria-label": "Change volume", "aria-valuetext": `${Math.round(heard * 100)}%`, min: 0, max: 1, step: "any", value: heard, onChange: (event) => change(event.currentTarget.valueAsNumber), className: "absolute inset-0 m-0 size-full cursor-pointer opacity-0" })] })] }));
}
function TimeLine({ clip, time, loadedTime, duration, onSeek }) {
    const [preview, setPreview] = useState(0);
    const barWidth = (fraction) => clip ? `${fraction * 100}%` : `calc(6px + ${fraction * 100}%)`;
    const progress = duration > 0 ? Math.min(time / duration, 1) : 0;
    return (_jsxs("span", { className: cn('group/line flex min-w-0 items-center', clip ? 'absolute inset-x-5 -top-7 z-1 h-11' : 'relative mx-[7px] h-full flex-1'), onPointerMove: ({ currentTarget, clientX }) => {
            const { left, width } = currentTarget.getBoundingClientRect();
            setPreview(Math.min(1, Math.max(0, (clientX - left) / width)));
        }, children: [_jsxs("span", { className: cn('relative w-full rounded-[3px] group-has-[:focus-visible]/line:outline-2 group-has-[:focus-visible]/line:outline-dc-focus-ring', clip ? 'h-1' : 'h-1.5 group-hover/line:shadow-[0_1px_1px_#00000047]'), children: [_jsx("span", { className: cn('absolute inset-y-0 rounded-[3px]', clip ? 'inset-x-0 bg-dc-opacity-blurple-16' : '-inset-x-[3px] bg-[#c9cace]/30') }), loadedTime > 0 && duration > 0 && _jsx("span", { className: cn('absolute inset-y-0 rounded-[3px]', clip ? 'left-0 bg-dc-opacity-blurple-16' : '-left-[3px] bg-white/30'), style: { width: barWidth(Math.min(loadedTime / duration, 1)) } }), !clip && _jsx("span", { className: "absolute inset-y-0 -left-[3px] rounded-[3px] bg-white/30 opacity-0 group-hover/line:opacity-100", style: { width: barWidth(preview) } }), _jsx("span", { className: cn('absolute inset-y-0 rounded-full', clip ? 'left-0 bg-[linear-gradient(90deg,var(--dc-background-brand),var(--dc-brand-400))]' : '-left-[3px] bg-dc-brand-500'), style: { width: barWidth(progress) }, children: _jsx("span", { className: cn('absolute top-1/2 -translate-y-1/2 rounded-full transition-transform duration-250', clip ? '-right-1.5 size-3 bg-white duration-[598ms] ease-(--dc-clip-spring) motion-reduce:transition-none shadow-[0_0_0_2px_var(--dc-background-brand),0_0_4px_var(--dc-background-brand)] group-hover/line:scale-115 group-has-[:focus-visible]/line:scale-115 group-has-active/line:scale-130' : 'right-[-2px] size-2.5 scale-0 bg-dc-brand-560 group-hover/line:scale-100 group-has-active/line:scale-100') }) }), _jsx("span", { className: cn('pointer-events-none absolute -translate-x-1/2 px-2 whitespace-nowrap opacity-0 transition-opacity duration-200 ease-out group-hover/line:opacity-100 group-has-active/line:opacity-100', clip ? 'bottom-[calc(100%+15px)] rounded-[8px] bg-dc-background-scrim-lightbox py-1 font-[Roboto,Helvetica_Neue,Arial,sans-serif] text-[12px]/[16px] font-normal text-white tabular-nums shadow-[inset_0_0_0_1px_var(--dc-opacity-blurple-32),var(--dc-shadow-high)]' : '-top-7 rounded-[3px] bg-black text-[12px]/[18px] font-semibold text-dc-primary-100 before:absolute before:top-full before:left-1/2 before:-ml-[5px] before:border-[5px] before:border-transparent before:border-t-black'), style: { left: `${preview * 100}%` }, children: formatMediaTime(duration * preview) })] }), _jsx("input", { type: "range", "aria-label": "Seek", min: 0, max: duration, step: 0.01, value: time, className: "absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 [&::-webkit-slider-thumb]:w-0 [&::-webkit-slider-thumb]:appearance-none", onChange: ({ currentTarget }) => onSeek(currentTarget.valueAsNumber) })] }));
}
const LEAVE_DELAY = 150;
const VOLUME_STEP = 0.05;
export function VideoPlayerVolume({ defaultVolume = 1, open, className, buttonClassName, sliderClassName, onChange }) {
    const [volume, setVolume] = useState(defaultVolume ** (1 / 2.8));
    const [isMuted, setIsMuted] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [isDragged, setIsDragged] = useState(false);
    const [isAdjusted, setIsAdjusted] = useState(false);
    const timer = useRef(undefined);
    useEffect(() => () => clearTimeout(timer.current), []);
    const heard = isMuted ? 0 : volume;
    const icon = heard === 0 ? 'voice-x' : heard < 0.5 ? 'voice-low' : 'voice-normal';
    function change(next) {
        const position = Math.min(1, Math.max(0, next));
        setVolume(position);
        setIsMuted(position === 0);
        onChange?.(position ** 2.8);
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
    return (_jsxs("span", { className: cn('relative block shrink-0', className), onPointerEnter: () => { clearTimeout(timer.current); setIsHovered(true); }, onPointerLeave: () => { clearTimeout(timer.current); timer.current = setTimeout(() => setIsHovered(false), LEAVE_DELAY); }, onBlur: () => setIsAdjusted(false), onKeyDown: adjust, children: [(open || isHovered || isDragged || isAdjusted) && (_jsxs("span", { "data-discord-volume-open": true, className: cn('group/slider absolute bottom-full z-2 mb-1 block rounded-[8px] bg-black/68 px-1 py-[5px]', sliderClassName), children: [_jsx("span", { className: "relative block h-[78px] w-1.5 rounded-[3px] bg-[#c9cace]/30", children: _jsx("span", { className: "absolute inset-x-0 bottom-0 rounded-[3px] bg-[#5865f2]", style: { height: `calc(6px + (100% - 6px) * ${heard})` }, children: _jsx("span", { className: "absolute top-[-2px] left-1/2 size-2.5 -translate-x-1/2 scale-0 rounded-full bg-[#4654c0] transition-transform duration-250 group-hover/slider:scale-100" }) }) }), _jsx("input", { type: "range", "aria-label": "Control volume", tabIndex: -1, min: 0, max: 1, step: "any", value: heard, className: "absolute top-2 left-0 m-0 h-[72px] w-full cursor-pointer opacity-0 [direction:rtl] [writing-mode:vertical-lr]", onChange: ({ currentTarget }) => change(currentTarget.valueAsNumber), onPointerDown: () => setIsDragged(true), onPointerUp: () => setIsDragged(false), onPointerCancel: () => setIsDragged(false) })] })), _jsx("button", { type: "button", "aria-label": "Control volume", className: buttonClassName, onClick: () => { setIsMuted(!isMuted); onChange?.(isMuted ? volume ** 2.8 : 0); }, children: _jsx(Icon, { name: icon, size: 24 }) })] }));
}
export function formatMediaTime(seconds) {
    if (seconds === undefined)
        return '-:--';
    const whole = Math.floor(seconds);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
function ReplayIcon({ size = 16 }) {
    return _jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, children: _jsx("path", { d: "M12,5 L12,1 L7,6 L12,11 L12,7 C15.31,7 18,9.69 18,13 C18,16.31 15.31,19 12,19 C8.69,19 6,16.31 6,13 L4,13 C4,17.42 7.58,21 12,21 C16.42,21 20,17.42 20,13 C20,8.58 16.42,5 12,5 L12,5 Z" }) });
}
