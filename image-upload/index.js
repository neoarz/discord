'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { Icon } from '../icon/index.js';
export function ImageUpload({ label, name, hint, image, variant = 'square', size, showMinimumSize, showIcon = variant === 'banner', showIconDisabled = variant === 'banner', removable = true, hovered, disabled, onSelect, onImageError, onRemove, onChange, className, ...props }) {
    const [chosen, setChosen] = useState();
    const pending = useRef(0);
    const [error, setError] = useState();
    const boxRef = useRef(null);
    const [isRemoved, setIsRemoved] = useState(false);
    const [previousImage, setPreviousImage] = useState(image);
    if (image !== previousImage) {
        setPreviousImage(image);
        setError(undefined);
        setChosen(undefined);
        setIsRemoved(false);
    }
    const shown = chosen ?? (isRemoved ? undefined : image);
    const isBanner = variant === 'banner';
    const height = size ?? (isBanner ? 180 : 138);
    useEffect(() => () => { pending.current++; }, [image, disabled]);
    async function choose(file) {
        const request = ++pending.current;
        const url = URL.createObjectURL(file);
        const preview = new Image();
        preview.src = url;
        try {
            await preview.decode();
        }
        catch {
            URL.revokeObjectURL(url);
            if (request !== pending.current)
                return;
            const message = 'Unable to process image';
            setError(message);
            onImageError?.(message);
            return;
        }
        if (request !== pending.current)
            return URL.revokeObjectURL(url);
        setError(undefined);
        setChosen(url);
        onSelect?.(file);
    }
    useEffect(() => () => {
        if (chosen)
            URL.revokeObjectURL(chosen);
    }, [chosen]);
    return (_jsxs("div", { ref: boxRef, className: cn('font-dc text-center', !isBanner && 'w-fit', className), children: [_jsxs("label", { "data-discord-hovered": hovered || undefined, className: cn('group/image dc-focus-ring relative block cursor-pointer rounded-[12px] bg-cover bg-center bg-no-repeat has-disabled:cursor-not-allowed', !disabled && 'dc-hover:shadow-[inset_0_0_120px_var(--dc-opacity-black-76)]', !shown && (isBanner ? disabled ? 'bg-dc-primary-500' : 'bg-linear-45 from-dc-guild-boosting-blue to-dc-guild-boosting-purple' : !name && 'bg-dc-background-base-lowest')), style: { width: isBanner ? undefined : height, height, backgroundImage: shown && `url("${shown}")` }, children: [_jsx("input", { type: "file", accept: ".jpg,.jpeg,.jfif,.png,.gif,.webp,.avif", "aria-label": label ?? hint ?? 'Change Avatar', disabled: disabled, className: "peer sr-only", onChange: (event) => {
                            onChange?.(event);
                            const file = event.currentTarget.files?.[0];
                            if (file)
                                void choose(file);
                        }, ...props }), name && !shown && _jsx("span", { "aria-hidden": true, className: "absolute inset-0 flex items-center justify-center text-[32px]/[40px] font-medium text-white group-dc-hover/image:invisible", children: _jsx("span", { className: "overflow-hidden whitespace-nowrap", children: name.replace(/'s /g, ' ').replace(/\w+/g, (word) => word.charAt(0)).replace(/\s/g, '') }) }), hint && !disabled && _jsx("span", { "aria-hidden": true, className: "invisible absolute inset-0 flex items-center justify-center text-[12px]/[12px] whitespace-pre text-white group-dc-hover/image:visible", children: hint }), (disabled ? showIconDisabled : showIcon) && _jsx("span", { className: cn('absolute flex size-7 items-center justify-center rounded-full text-dc-primary-500 shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] peer-disabled:opacity-50', disabled && !isBanner ? 'bg-dc-background-surface-high' : 'bg-white', isBanner ? 'top-4 right-4 text-dc-primary-400 dc-light:text-dc-primary-500' : "top-0 right-0 bg-(image:--dc-image-image-upload) bg-center bg-no-repeat dc-light:bg-(image:--dc-image-image-upload-light)"), children: isBanner && _jsx(Icon, { name: shown ? 'pencil' : 'image-plus', size: 18 }) })] }), error && !onImageError && _jsx("div", { role: "alert", className: "mt-2 text-[12px]/[16px] text-dc-text-feedback-critical", children: error }), showMinimumSize && !shown && !disabled && _jsxs("small", { className: "mt-2.5 block text-[10px]/[normal] text-dc-text-muted", children: ["Minimum Size: ", _jsx("strong", { className: "font-bold", children: "128x128" })] }), removable && shown && !disabled && (_jsx("button", { type: "button", className: "dc-focus-ring mt-3 cursor-pointer rounded-[4px] text-[14px]/[14px] font-semibold text-dc-interactive-text hover:text-dc-interactive-text-hover", onClick: () => {
                    const input = boxRef.current?.querySelector('input');
                    if (input)
                        input.value = '';
                    pending.current++;
                    setError(undefined);
                    setChosen(undefined);
                    setIsRemoved(true);
                    onRemove?.();
                }, children: "Remove" }))] }));
}
