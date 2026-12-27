'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cloneElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ContextMenu } from '../context-menu/index.js';
const GAP = 12;
const EDGE = 48;
const FIRST_ITEM = 9;
/** Time to move the pointer over to the submenu. */
const CLOSE_DELAY_MS = 100;
export function ContextMenuSubmenu({ trigger, open, children }) {
    const triggerRef = useRef(null);
    const layerRef = useRef(null);
    const timer = useRef(undefined);
    const [openedBy, setOpenedBy] = useState();
    const isOpen = open || openedBy !== undefined;
    useEffect(() => () => clearTimeout(timer.current), []);
    useLayoutEffect(() => {
        const layer = layerRef.current;
        const item = triggerRef.current?.firstElementChild;
        if (!isOpen || !layer || !item)
            return;
        // The top layer is not clipped by the menu, which scrolls.
        layer.showPopover();
        const place = () => {
            const { left, right, top } = item.getBoundingClientRect();
            const fitsRight = right + layer.offsetWidth <= window.innerWidth || left < layer.offsetWidth;
            const lowest = Math.max(8, window.innerHeight - layer.offsetHeight - EDGE);
            Object.assign(layer.style, { left: `${fitsRight ? right : left - layer.offsetWidth}px`, top: `${Math.min(top - FIRST_ITEM, lowest)}px` });
        };
        place();
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        return () => {
            window.removeEventListener('resize', place);
            window.removeEventListener('scroll', place, true);
        };
    }, [isOpen]);
    useEffect(() => {
        if (openedBy === 'keyboard')
            layerRef.current?.querySelector('[role^="menuitem"]:not([aria-disabled="true"])')?.focus();
    }, [openedBy]);
    function show(by) {
        clearTimeout(timer.current);
        setOpenedBy(by);
    }
    function openWithKey(event) {
        if (event.key !== 'ArrowRight')
            return;
        event.preventDefault();
        event.stopPropagation();
        show('keyboard');
    }
    function returnWithKey(event) {
        event.stopPropagation();
        if (event.key !== 'ArrowLeft' || event.target instanceof HTMLInputElement)
            return;
        event.preventDefault();
        setOpenedBy(undefined);
        triggerRef.current?.querySelector('[role^="menuitem"]')?.focus();
    }
    return (_jsxs("div", { onBlur: ({ currentTarget, relatedTarget }) => {
            if (!currentTarget.contains(relatedTarget))
                setOpenedBy(undefined);
        }, onMouseEnter: () => show('pointer'), onMouseLeave: () => {
            timer.current = setTimeout(() => setOpenedBy(undefined), CLOSE_DELAY_MS);
        }, children: [_jsx("div", { ref: triggerRef, onKeyDown: openWithKey, onClick: ({ detail }) => show(detail === 0 ? 'keyboard' : 'pointer'), children: cloneElement(trigger, { 'aria-expanded': isOpen, 'data-discord-hovered': isOpen || trigger.props['data-discord-hovered'] }) }), isOpen && (_jsx("div", { ref: layerRef, popover: "manual", onKeyDown: returnWithKey, className: "fixed inset-auto m-0 overflow-visible border-0 bg-transparent p-0", style: { paddingInline: GAP }, children: _jsx(ContextMenu, { className: "max-h-[360px]", children: children }) }))] }));
}
