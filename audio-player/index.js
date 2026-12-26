'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { AttachmentActions } from '../attachment/index.js';
import { VideoPlayerControls } from '../video-player/index.js';
export function AudioPlayer({ name, href, fileSize, durationSeconds, currentTime = 0, loadedTime, defaultPlaying = false, hovered, onAction, className }) {
    const [isPlaying, setIsPlaying] = useState(defaultPlaying);
    function setPlaying(playing) {
        setIsPlaying(playing);
        onAction?.({ type: playing ? 'play' : 'pause' });
    }
    return (_jsxs("div", { "data-discord-hovered": hovered || undefined, className: cn('group/audio relative w-[432px] max-w-full rounded-[8px] border border-dc-border-subtle bg-dc-background-base-lower p-4 select-none', className), children: [_jsx("div", { className: "flex before:h-10 before:w-6 before:bg-(image:--dc-image-audio-file) before:bg-size-[100%_auto] before:bg-no-repeat", children: _jsxs("div", { className: "flex-auto overflow-hidden px-2 text-[16px]/[16px] whitespace-nowrap", children: [_jsx("a", { href: href, className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline", children: name }), _jsx("div", { className: "truncate text-[12px]/[16px] font-medium text-dc-text-muted opacity-70", children: fileSize })] }) }), _jsx("div", { "data-discord-theme": "onyx", className: "mt-1 rounded-[8px] bg-black/40 text-white", children: _jsx(VideoPlayerControls, { playing: isPlaying, currentTime: currentTime, loadedTime: loadedTime, durationSeconds: durationSeconds, onPlayingChange: setPlaying, onAction: onAction }) }), _jsx(AttachmentActions, { className: "group-dc-hover/audio:opacity-100 group-has-[[data-discord-volume-open]]/audio:hidden", onAction: () => onAction?.({ type: 'download' }) })] }));
}
