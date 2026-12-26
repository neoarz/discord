'use client';
import { jsx as _jsx } from "react/jsx-runtime";
export function SystemMessageLink({ children, color, onClick }) {
    function clickOnKey(event) {
        if (event.key !== 'Enter' && event.key !== ' ')
            return;
        event.preventDefault();
        onClick?.();
    }
    return _jsx("span", { role: "button", tabIndex: 0, className: "dc-focus-ring cursor-pointer rounded-[4px] font-(--dc-weight-link) text-dc-interactive-text-active hover:underline", style: { color }, onClick: onClick, onKeyDown: clickOnKey, children: children });
}
