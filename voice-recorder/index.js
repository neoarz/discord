'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { ChatBoxSendButton } from '../chat-box/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import { VoiceMessageWaveform } from '../voice-message/index.js';
/** Pass it to `voiceRecorder` of a ChatBox. */
export function VoiceRecorder({ waveform, duration, state = 'recording', progress, defaultPlaying = false, playing, nearLimit, onPlayingChange, onSeek, onStop, onDelete, onSend, className }) {
    const [started, setStarted] = useState(defaultPlaying);
    const [isDragging, setDragging] = useState(false);
    const [seek, setSeek] = useState();
    const isRecording = state === 'recording';
    if (seek && (isRecording || seek.from !== progress))
        setSeek(undefined);
    const position = seek && seek.from === progress ? seek.progress : progress;
    const ended = !isDragging && position !== undefined && position >= 1;
    if (started && (isRecording || ended))
        setStarted(false);
    const isPlaying = !ended && (playing ?? started);
    const [minutes = '0', seconds = '0'] = duration.split(':');
    const elapsed = Number(minutes) * 60 + Number(seconds);
    const warning = isRecording && (nearLimit ?? elapsed >= 1169.5);
    function togglePlaying() {
        if (ended)
            seekTo(0);
        if (playing === undefined)
            setStarted(!isPlaying);
        onPlayingChange?.(!isPlaying);
    }
    function seekTo(place, dragging = isDragging) {
        const finished = !dragging && place >= 1;
        if (finished && isPlaying) {
            setStarted(false);
            onPlayingChange?.(false);
        }
        const next = finished ? 0 : place;
        setSeek({ from: progress, progress: next });
        onSeek?.(next);
    }
    return (_jsxs("div", { role: "group", "aria-label": "Record Voice Message", className: cn('flex min-h-14 items-center gap-2 pr-3 text-dc-interactive-text', className), children: [_jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-4", children: [isRecording ? (_jsx(VoiceRecorderButton, { icon: "stop", label: "Stop", accessibleName: "Stop Voice Message Recording", onClick: onStop })) : (_jsx(VoiceRecorderButton, { icon: isPlaying ? 'pause' : 'play', label: isPlaying ? 'Pause' : 'Play', accessibleName: isPlaying ? 'Pause voice message' : 'Play voice message', active: isPlaying, onClick: togglePlaying })), _jsx(VoiceMessageWaveform, { waveform: waveform, mode: isRecording ? 'recording' : 'fluid', progress: isRecording ? 1 : ended ? 0 : position, onSeek: isRecording ? undefined : seekTo, onDraggingChange: (dragging) => {
                            setDragging(dragging);
                            if (!dragging && position === 1)
                                seekTo(1, false);
                        }, className: cn('flex-1', isRecording ? 'mask-[linear-gradient(to_right,transparent,#000_12%)]' : 'ml-1') }), _jsxs("span", { className: "flex shrink-0 items-center gap-1 text-[14px]/[18px] font-normal", children: [isRecording && _jsx("span", { className: "size-1 rounded-full bg-dc-text-feedback-critical" }), _jsx("span", { className: cn('min-w-8 tabular-nums', 'text-dc-text', warning && ['animate-[dc-recorder-warning_1s_steps(1)_infinite] motion-reduce:[animation-duration:2s]', elapsed >= 1184.5 && 'motion-safe:[animation-duration:500ms]']), children: duration })] })] }), _jsx("span", { className: "h-[22px] w-px shrink-0 bg-dc-border-subtle" }), _jsx(VoiceRecorderButton, { icon: "trash", label: "Delete", accessibleName: "Delete Voice Message", onClick: onDelete }), _jsx(Tooltip, { label: "Send", children: _jsx(ChatBoxSendButton, { label: "Send Voice Message", className: "dc-light:[--dc-send-active:var(--dc-brand-600)] dc-light:[--dc-send-hover:var(--dc-brand-560)] dc-light:[--dc-send-icon-hover:currentcolor]", onClick: onSend }) })] }));
}
function VoiceRecorderButton({ icon, label, accessibleName, active, onClick }) {
    return (_jsx(Tooltip, { label: label, children: _jsx("button", { type: "button", "aria-label": accessibleName, className: cn('dc-focus-ring flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] transition-colors duration-200 hover:bg-dc-interactive-background-selected hover:text-dc-interactive-text-active', active && 'text-dc-interactive-text-active'), onClick: onClick, children: _jsx(Icon, { name: icon, size: 20 }) }) }));
}
