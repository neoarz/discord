'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { CustomColorPicker } from '../custom-color-picker/index.js';
import { Icon } from '../icon/index.js';
import { Popout } from '../popout/index.js';
export function AppColorPicker({ value, defaultValue, clearable, open, 'aria-invalid': isInvalid, 'aria-labelledby': labelId, className, onChange }) {
    const [picked, setPicked] = useState(defaultValue ?? null);
    const [isOpened, setIsOpened] = useState(false);
    const color = value === undefined ? picked : value;
    const isOpen = open ?? isOpened;
    const trigger = useRef(null);
    const id = useId();
    function change(next) {
        setPicked(next);
        onChange?.(next);
    }
    return (_jsx(Popout, { side: "bottom", open: open, onOpenChange: setIsOpened, content: _jsx(CustomColorPicker, { color: color ?? '#000000', onChange: change }), children: _jsxs("div", { className: cn('relative w-full rounded-[8px] border border-dc-input-border bg-dc-input-background font-dc text-[16px]/[20px] -outline-offset-2 outline-dc-input-border-active transition-[border-color] duration-100 focus-within:outline-2', isOpen && 'outline-2', isInvalid && 'border-dc-input-border-error bg-dc-input-background-error outline-dc-input-border-error', className), children: [_jsxs("button", { ref: trigger, type: "button", "aria-haspopup": "dialog", "aria-expanded": isOpen, id: id, "aria-labelledby": labelId && `${labelId} ${id}`, "aria-invalid": isInvalid, className: "flex min-h-[38px] w-full cursor-pointer items-center gap-2 pr-2.5 pl-3 text-left outline-none", children: [_jsx("span", { className: cn('size-5 shrink-0 rounded-[4px] inset-ring inset-ring-dc-border-subtle', !color && 'bg-[linear-gradient(135deg,transparent_calc(50%-1px),var(--dc-icon-muted)_calc(50%-1px),var(--dc-icon-muted)_calc(50%+1px),transparent_calc(50%+1px))] inset-ring-[1.5px] inset-ring-dc-icon-muted'), style: { backgroundColor: color ?? undefined } }), _jsx("span", { className: cn('min-w-0 flex-1 tabular-nums', color ? 'text-dc-text' : 'text-dc-text-subtle'), children: color ? color.toUpperCase() : 'Choose a color' }), _jsx(Icon, { name: "chevron-large-down", size: 20, className: cn('shrink-0 text-dc-icon-strong motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out', isOpen && 'transform-[rotateX(180deg)]') })] }), clearable && color && (_jsx("button", { type: "button", "aria-label": "Clear", className: "absolute inset-y-0 right-9 cursor-pointer px-1 text-dc-icon-subtle outline-none hover:text-dc-icon-strong focus-visible:text-dc-icon-strong", onClick: (event) => {
                        // A click that reaches the Popout closes it.
                        if (!isOpened)
                            event.stopPropagation();
                        change(null);
                        requestAnimationFrame(() => trigger.current?.focus());
                    }, children: _jsx(Icon, { name: "circle-x", size: 16 }) }))] }) }));
}
