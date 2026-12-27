'use client';
import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
const TYPES = {
    blocked: { icon: 'deny', text: (count) => `${count || 'No'} blocked ${count === 1 ? 'message' : 'messages'}` },
    ignored: { icon: 'eye-slash', text: (count) => `${count || 'No'} ignored ${count === 1 ? 'message' : 'messages'}` },
    spam: { icon: 'x-small', text: (count) => `${count} ${count === 1 ? 'message' : 'messages'} hidden from likely spammer.` },
    unlinked: { icon: 'game-controller', text: (count, names, onUserClick) => unlinkedText(count, names, onUserClick) },
    suspended: { icon: 'chat-x', text: (count) => `${count === 0 ? 'No messages' : count === 1 ? 'One message' : 'Some messages'} removed from a suspended account.` },
};
function unlinkedText(count, names, onUserClick) {
    const link = (name) => name && _jsx("button", { type: "button", className: "dc-focus-ring cursor-pointer rounded-[4px] font-medium text-dc-interactive-text-active hover:underline", onClick: () => onUserClick?.(name), children: name });
    if (names.length <= 1)
        return _jsxs(_Fragment, { children: [link(names[0]), " sent ", count === 1 ? 'a message' : 'messages', " in game but hasn't linked their Discord account yet."] });
    const others = names.length > 2 ? ` +${names.length - 2}` : '';
    return _jsxs(_Fragment, { children: [link(names[0]), ", ", link(names[1]), others, " sent messages in game but haven't linked their Discord accounts yet."] });
}
export function MessageGroup({ type = 'blocked', compact, messageCount, userNames = [], onUserClick, defaultCollapsed = true, children }) {
    const { icon, text } = TYPES[type];
    const isSuspended = type === 'suspended';
    const [isFolded, setIsFolded] = useState(defaultCollapsed);
    const isCollapsed = isFolded || isSuspended;
    return (_jsxs("div", { className: cn(compact ? 'mt-px' : 'mt-[17px]', !isCollapsed && 'bg-dc-message-background-hover'), children: [_jsxs("div", { role: "group", className: cn('group/fold relative rounded-r-[4px] py-1 pr-6 pl-[72px] text-[16px]/[22px] font-(--dc-weight-body) select-none hover:bg-dc-message-background-hover', compact && 'pl-20'), children: [_jsx("span", { className: cn('h-[1lh] items-center justify-center text-dc-text-muted', compact ? 'relative -ms-[4ch] me-4 inline-flex align-top' : 'absolute left-0 flex w-[72px]'), children: _jsx(Icon, { name: icon, size: isSuspended ? 18 : 16, className: cn(isSuspended && '-mt-0.5') }) }), _jsx("span", { className: isSuspended ? 'text-dc-channels' : 'text-dc-text', children: text(messageCount, userNames, onUserClick) }), !isSuspended && (_jsxs(_Fragment, { children: [' — ', _jsx("span", { role: "button", tabIndex: 0, "aria-expanded": !isCollapsed, className: "dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-muted group-hover/fold:text-dc-text-link hover:underline", onClick: () => setIsFolded(!isCollapsed), onKeyDown: (event) => {
                                    if (event.key !== 'Enter' && event.key !== ' ')
                                        return;
                                    event.preventDefault();
                                    setIsFolded(!isCollapsed);
                                }, children: isCollapsed ? 'Show' : 'Hide' })] }))] }), !isCollapsed && children] }));
}
