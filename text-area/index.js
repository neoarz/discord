'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useId, useRef, useState } from 'react';
import { cn } from '../utils.js';
import { TEXT_INPUT_BOX_CLASS, TEXT_INPUT_FIELD_CLASS, TextInputCount, useFormReset } from '../text-input/index.js';
const SCROLLBAR = '[&::-webkit-scrollbar]:w-3.5 [&::-webkit-scrollbar-thumb]:rounded-[7px] [&::-webkit-scrollbar-thumb]:border-3 [&::-webkit-scrollbar-thumb]:border-transparent [&::-webkit-scrollbar-thumb]:bg-(--dc-scrollbar-auto-thumb) [&::-webkit-scrollbar-thumb]:bg-clip-padding';
const SIDE_PADDING = 10;
const DIGIT_WIDTH = 7.23;
/** Discord keeps the text away from the edge by the width of a full count, such as `190 / 190`. */
function countPadding(maxLength) {
    return DIGIT_WIDTH * (`${maxLength}`.length + `${maxLength} / `.length) + SIDE_PADDING;
}
export function TextArea({ showCharacterCount, autosize, maxRows = 15, rows = 3, style, className, value, defaultValue, onChange, ...props }) {
    const [typed, setTyped] = useState(String(defaultValue ?? ''));
    const countId = useId();
    const boxRef = useRef(null);
    useFormReset(boxRef, () => setTyped(String(defaultValue ?? '')));
    const box = (_jsx("div", { ref: boxRef, className: TEXT_INPUT_BOX_CLASS, children: _jsx("textarea", { rows: rows, value: value, style: { minHeight: autosize ? `${rows}lh` : undefined, maxHeight: autosize ? `calc(${maxRows}lh - 1px)` : undefined, paddingRight: showCharacterCount && props.maxLength !== undefined ? countPadding(props.maxLength) : undefined, ...style }, defaultValue: defaultValue, className: cn(TEXT_INPUT_FIELD_CLASS, SCROLLBAR, 'block w-full resize-none px-2.5 py-3 leading-[normal]', autosize && 'box-content w-0 flex-1 pb-[13px] field-sizing-content', className), onChange: (event) => {
                setTyped(event.currentTarget.value);
                onChange?.(event);
            }, ...props, "aria-required": props['aria-required'] ?? props.required, "aria-describedby": [props['aria-describedby'], showCharacterCount && countId].filter(Boolean).join(' ') || undefined }) }));
    if (!showCharacterCount)
        return box;
    return (_jsxs("div", { className: "w-full", children: [box, _jsx(TextInputCount, { id: countId, text: String(value ?? typed), maxLength: props.maxLength })] }));
}
