'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { TextInput } from '../text-input/index.js';
export function SearchBar({ placeholder = 'Search', clearable = true, ...props }) {
    return _jsx(TextInput, { role: "searchbox", "aria-label": placeholder, placeholder: placeholder, icon: "magnifying-glass", clearable: clearable, ...props });
}
