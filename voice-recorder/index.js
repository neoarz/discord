'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { ChatBoxSendButton } from '../chat-box/index.js';
import { Icon } from '../icon/index.js';
import { Tooltip } from '../tooltip/index.js';
import { VoiceMessageWaveform } from '../voice-message/index.js';
/** Pass it to `voiceRecorder` of a ChatBox. */
export function VoiceRecorder({ waveform, duration, state = 'recording', progress, defaultPlaying = false, nearLimit, onPlayingChange, onSeek, onStop, onDelete, onSend, className }) {
    const [isPlaying, setIsPlaying] = useState(defaultPlaying);
    const [seek, setSeek] = useState();
    if (seek && seek.from !== progress)
        setSeek(undefined);
    const isRecording = state === 'recording';
    function togglePlaying() {
        setIsPlaying(!isPlaying);
        onPlayingChange?.(!isPlaying);
    }
    function seekTo(place) {
        setSeek({ from: progress, progress: place });
        onSeek?.(place);
    }
    return (_jsxs("div", { role: "group", "aria-label": "Record Voice Message", className: cn('flex min-h-14 items-center gap-2 pr-3 text-dc-interactive-text', className), children: [_jsxs("div", { className: "flex min-w-0 flex-1 items-center gap-4", children: [isRecording ? (_jsx(VoiceRecorderButton, { icon: "stop", label: "Stop", onClick: onStop })) : (_jsx(VoiceRecorderButton, { icon: isPlaying ? 'pause' : 'play', label: isPlaying ? 'Pause' : 'Play', onClick: togglePlaying })), _jsx(VoiceMessageWaveform, { waveform: waveform, progress: isRecording ? 1 : (seek?.progress ?? progress), onSeek: isRecording ? undefined : seekTo, className: cn('flex-1', isRecording ? 'mask-[linear-gradient(to_right,transparent,#000_12%)]' : 'ml-1') }), _jsxs("span", { className: "flex shrink-0 items-center gap-1 text-[14px]/[18px] font-normal", children: [isRecording && _jsx("span", { className: "size-1 rounded-full bg-dc-text-feedback-critical" }), _jsx("span", { className: cn('min-w-8 tabular-nums', nearLimit ? 'text-dc-text-feedback-critical' : 'text-dc-text'), children: duration })] })] }), _jsx("span", { className: "h-[22px] w-px shrink-0 bg-dc-border-subtle" }), _jsx(VoiceRecorderButton, { icon: "trash", label: "Delete", onClick: onDelete }), _jsx(Tooltip, { label: "Send", children: _jsx(ChatBoxSendButton, { label: "Send", className: "dc-light:[--dc-send-active:var(--dc-brand-600)] dc-light:[--dc-send-hover:var(--dc-brand-560)] dc-light:[--dc-send-icon-hover:currentcolor]", onClick: onSend }) })] }));
}
function VoiceRecorderButton({ icon, label, onClick }) {
    return (_jsx(Tooltip, { label: label, children: _jsx("button", { type: "button", "aria-label": label, className: "dc-focus-ring flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] transition-colors duration-200 hover:bg-dc-interactive-background-selected hover:text-dc-interactive-text-active", onClick: onClick, children: _jsx(Icon, { name: icon, size: 20 }) }) }));
}
