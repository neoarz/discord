'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function ImageUpload({ label = 'Upload Image', name, hint, image, variant = 'square', size, showMinimumSize, removable, hovered, disabled, onSelect, onRemove, onChange, className, ...props }) {
    const [chosen, setChosen] = useState();
    const boxRef = useRef(null);
    const [isRemoved, setIsRemoved] = useState(false);
    const [previousImage, setPreviousImage] = useState(image);
    if (image !== previousImage) {
        setPreviousImage(image);
        setChosen(undefined);
        setIsRemoved(false);
    }
    const shown = chosen ?? (isRemoved ? undefined : image);
    const isBanner = variant === 'banner';
    const height = size ?? (isBanner ? 180 : 138);
    useEffect(() => () => {
        if (chosen)
            URL.revokeObjectURL(chosen);
    }, [chosen]);
    return (_jsxs("div", { ref: boxRef, className: cn('font-dc text-center', !isBanner && 'w-fit', className), children: [_jsxs("label", { "data-discord-hovered": hovered || undefined, className: cn('group/image dc-focus-ring relative block cursor-pointer rounded-[12px] bg-cover bg-center bg-no-repeat has-disabled:cursor-not-allowed', !disabled && 'dc-hover:shadow-[inset_0_0_120px_var(--dc-opacity-black-76)]', !shown && (disabled ? 'bg-dc-primary-500' : isBanner ? 'bg-linear-45 from-dc-guild-boosting-blue to-dc-guild-boosting-purple' : !name && 'bg-dc-background-base-lowest')), style: { width: isBanner ? undefined : height, height, backgroundImage: shown && `url("${shown}")` }, children: [_jsx("input", { type: "file", accept: "image/*", "aria-label": label, disabled: disabled, className: "peer sr-only", onChange: (event) => {
                            onChange?.(event);
                            const file = event.currentTarget.files?.[0];
                            if (!file)
                                return;
                            setChosen(URL.createObjectURL(file));
                            onSelect?.(file);
                        }, ...props }), name && !shown && _jsx("span", { "aria-hidden": true, className: "absolute inset-0 flex items-center justify-center text-[32px]/[40px] font-medium text-white group-dc-hover/image:invisible", children: _jsx("span", { className: "overflow-hidden whitespace-nowrap", children: name.replace(/'s /g, ' ').replace(/\w+/g, (word) => word.charAt(0)).replace(/\s/g, '') }) }), hint && !disabled && _jsx("span", { "aria-hidden": true, className: "invisible absolute inset-0 flex items-center justify-center text-[12px]/[12px] whitespace-pre text-white group-dc-hover/image:visible", children: hint }), _jsx("span", { className: cn('absolute flex size-7 items-center justify-center rounded-full bg-white text-dc-primary-500 shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] peer-disabled:opacity-50', isBanner ? 'top-4 right-4' : "top-0 right-0 bg-(image:--dc-image-image-upload) bg-center bg-no-repeat dc-light:bg-(image:--dc-image-image-upload-light)"), children: isBanner && _jsx(Icon, { name: shown ? 'pencil' : 'image-plus', size: 18 }) })] }), showMinimumSize && !shown && !disabled && _jsxs("small", { className: "mt-2.5 block text-[10px]/[normal] text-dc-text-muted", children: ["Minimum Size: ", _jsx("strong", { className: "font-bold", children: "128x128" })] }), removable && shown && !disabled && (_jsx("button", { type: "button", className: "dc-focus-ring mt-2.5 cursor-pointer rounded-[4px] text-[14px]/[14px] font-semibold text-dc-interactive-text hover:text-dc-interactive-text-hover", onClick: () => {
                    const input = boxRef.current?.querySelector('input');
                    if (input)
                        input.value = '';
                    setChosen(undefined);
                    setIsRemoved(true);
                    onRemove?.();
                }, children: "Remove" }))] }));
}
