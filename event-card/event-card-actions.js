'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { Button } from '../button/index.js';
export function EventCardActions({ state, locationType = 'voice', joined, interested, editable, canStart = state === 'soon', shareable, locked, visiting, size = 'sm', onSelect }) {
    const [isCopied, setIsCopied] = useState(false);
    const isLive = state === 'live';
    const joinLabel = joined ? 'Go To Channel' : locationType === 'voice' ? 'Join' : 'Listen In';
    useEffect(() => {
        if (!isCopied)
            return;
        const timer = setTimeout(() => setIsCopied(false), 1000);
        return () => clearTimeout(timer);
    }, [isCopied]);
    function copyLink() {
        setIsCopied(true);
        onSelect?.('copy-link');
    }
    return (_jsxs(_Fragment, { children: [shareable ? (_jsx(Button, { variant: "secondary", size: size, icon: "share", "aria-label": "Share Link", onClick: () => onSelect?.('share'), children: "Share" })) : (_jsx(Button, { variant: "secondary", size: size, icon: isCopied ? 'checkmark-large' : 'link', disabled: isCopied, onClick: copyLink, children: isCopied ? 'Copied' : 'Copy Link' })), isLive && locationType !== 'external' && _jsx(Button, { size: size, variant: "success", disabled: locked, onClick: () => onSelect?.('join'), children: locked ? 'Channel Locked' : joinLabel }), visiting && _jsx(Button, { size: size, variant: "success", onClick: () => onSelect?.('join-server'), children: "Join Server" }), !visiting && !isLive && (_jsx(Button, { size: size, variant: interested ? 'success' : 'secondary', icon: interested ? 'checkmark-large' : 'bell', "aria-pressed": interested, onClick: () => onSelect?.('interested'), children: "Interested" })), editable && isLive && locationType === 'external' && _jsx(Button, { variant: "secondary", size: size, onClick: () => onSelect?.('end'), children: "End Event" }), editable && canStart && !isLive && state !== 'canceled' && state !== 'over' && _jsx(Button, { size: size, variant: "primary", onClick: () => onSelect?.('start'), children: "Start" })] }));
}
