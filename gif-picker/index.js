'use client';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Fragment, useState } from 'react';
import { cn } from '../utils.js';
import { Button } from '../button/index.js';
import { ButtonGroup } from '../button-group/index.js';
import { GifFavoriteButton } from '../gif/index.js';
import { Icon } from '../icon/index.js';
import { SearchBar } from '../search-bar/index.js';
const COLUMNS = [0, 1];
const PLACEHOLDER_HEIGHTS = [180, 130, 150, 210, 125, 165];
const FAVORITE_HINTS = [
    { text: 'Click the star in the corner of a gif to favorite it', spacers: 0 },
    { text: 'Favorites will show up here!', spacers: 0 },
    { text: 'So uhh… maybe go favorite some GIFs?', spacers: 15 },
    { text: 'Uh, go favorite them… please', spacers: 16 },
    { text: 'Why uh are you still here?', spacers: 0 },
];
function resultColumns(results) {
    const columns = [[], []];
    const heights = [0, 0];
    for (const result of results) {
        const index = heights[0] <= heights[1] ? 0 : 1;
        columns[index].push(result);
        heights[index] += result.ratio;
    }
    return columns;
}
/** Fills an ExpressionPicker. */
export function GifPicker({ categories = [], results, title, favorites, loading, defaultQuery = '', query: controlledQuery, suggestions = [], onQueryChange, onBack, onSelectCategory, onSelect, onFavoriteChange, className }) {
    const [text, setQuery] = useState(defaultQuery);
    const query = controlledQuery ?? text;
    const isWithoutFavorites = favorites && !loading && results?.length === 0 && query === '';
    function find(text) {
        if (controlledQuery === undefined)
            setQuery(text);
        onQueryChange?.(text);
    }
    function goBack() {
        if (query)
            find('');
        onBack?.();
    }
    const search = _jsx(SearchBar, { placeholder: favorites ? 'Search Favorites' : 'Search Klipy', value: query, onChange: (event) => find(event.currentTarget.value) });
    return (_jsxs("div", { className: cn('flex h-full flex-col overflow-hidden bg-dc-background-base-lower font-dc text-dc-text', className), children: [_jsxs("div", { className: "flex shrink-0 items-center border-b border-dc-border-subtle bg-dc-background-surface-high px-4 pb-3", children: [(title || results) && (_jsx("button", { type: "button", "aria-label": "Back", className: "dc-focus-ring mr-2 flex h-7 shrink-0 cursor-pointer items-center rounded-[4px] text-dc-text-muted hover:text-dc-text", onClick: goBack, children: _jsx(Icon, { name: "arrow-small-left", size: 24 }) })), title ? (_jsxs("div", { className: "flex min-w-0 grow items-center gap-6", children: [_jsx("h2", { className: "ml-2 min-w-0 truncate text-[16px]/[20px] font-semibold text-dc-text-strong", children: title }), favorites && !isWithoutFavorites && _jsx("div", { className: "min-w-0 flex-1", children: search })] })) : search] }), _jsxs("div", { className: cn('dc-scrollbar-thin dc-scrollbar-fade min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable]', !isWithoutFavorites && 'pt-3 pr-1 pb-3 pl-3'), children: [loading && !title && !results && _jsx("div", { "aria-busy": "true", className: "grid grid-cols-2 gap-3 opacity-10", children: Array.from({ length: 8 }, (_, index) => _jsx("div", { className: "h-[110px] rounded-[5px] bg-black" }, index)) }), loading && (title || results) && (_jsx("div", { "aria-busy": "true", className: "flex items-start gap-3", children: COLUMNS.map((column) => (_jsx("div", { className: "grid min-w-0 flex-1 gap-3", children: PLACEHOLDER_HEIGHTS.filter((_, index) => index % COLUMNS.length === column).map((height) => _jsx("div", { className: "rounded-[5px] bg-dc-background-mod-muted", style: { height } }, height)) }, column))) })), isWithoutFavorites && (_jsx("div", { className: "my-1.5 ml-1.5 grid grid-cols-3", children: FAVORITE_HINTS.map(({ text, spacers }, index) => (_jsxs(Fragment, { children: [_jsxs("p", { className: "relative m-1.5 flex h-40 items-center justify-center rounded-[5px] bg-dc-background-mod-muted p-5 text-center text-[15px]/[24px]", children: [index === 0 && _jsx(Icon, { name: "star", size: 29, className: "absolute top-1.5 right-1.5 text-dc-text-feedback-warning" }), text] }), Array.from({ length: spacers }, (_, spacer) => _jsx("span", { className: "h-40" }, spacer))] }, text))) })), !loading && !results && (_jsx("div", { className: "grid grid-cols-2 gap-3", children: categories.map((category) => _jsx(GifPickerCategoryButton, { category: category, onClick: () => onSelectCategory?.(category.name) }, category.name)) })), !loading && results && results.length > 0 && (_jsx("div", { className: "flex items-start gap-3", children: resultColumns(results).map((column, index) => (_jsx("div", { className: "grid min-w-0 flex-1 gap-3", children: column.map((result) => _jsx(GifPickerItem, { result: result, onClick: () => onSelect?.(result), onFavoriteChange: (favorite) => onFavoriteChange?.(result, favorite) }, result.description)) }, index))) })), !loading && results && results.length > 0 && !favorites && suggestions.length > 0 && (_jsxs("div", { className: "py-8 text-center", children: [_jsx("p", { className: "mb-2 text-[16px]/[20px] font-medium text-dc-text-feedback-warning", children: "Your perfect GIF is in another castle. Try the suggested keywords below!" }), _jsx(ButtonGroup, { children: suggestions.slice(0, 5).map((word) => _jsx(Button, { variant: "secondary", size: "sm", onClick: () => find(word), children: word }, word)) })] })), !loading && results?.length === 0 && !isWithoutFavorites && (_jsx("p", { className: "flex h-full items-center justify-center text-center text-[14px]/[18px] font-medium text-dc-primary-400 dc-light:text-[#99aab5]", children: favorites ? 'No favorite GIFs match your search.' : 'No GIFs match your search.' }))] })] }));
}
function GifPickerCategoryButton({ category: { name, image, type }, onClick }) {
    return (_jsxs("button", { type: "button", className: "group/category dc-focus-ring relative h-[110px] cursor-pointer overflow-hidden rounded-[5px] bg-dc-primary-800 text-left", onClick: onClick, children: [_jsx(GifPickerMedia, { src: image }), _jsx("span", { className: cn('absolute inset-0 rounded-[4px] border border-transparent transition-[backdrop-filter] duration-150 ease-out group-hover/category:rounded-[5px] group-hover/category:border-dc-border-strong group-hover/category:backdrop-blur-[4px] group-hover/category:backdrop-brightness-60', type === 'favorites' ? 'bg-dc-background-brand/80' : 'bg-dc-background-scrim') }), _jsxs("span", { className: "absolute inset-0 flex items-center justify-center text-[16px]/[16px] font-semibold text-white [text-shadow:0_1px_1px_rgb(0_0_0/0.6)]", children: [type === 'trending' && _jsx(Icon, { name: "analytics", size: 20, className: "mr-1 shrink-0" }), name] })] }));
}
function GifPickerItem({ result: { src, description, ratio, favorite }, onClick, onFavoriteChange }) {
    return (_jsxs("div", { className: "group/result relative overflow-hidden rounded-[5px] outline-offset-0 outline-dc-border-focus transition-shadow duration-150 ease-out focus-within:outline-2 hover:shadow-[0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-low)]", style: { aspectRatio: 1 / ratio }, children: [_jsx("button", { type: "button", "aria-label": description, className: "block size-full cursor-pointer outline-none", onClick: onClick, children: _jsx(GifPickerMedia, { src: src }) }), _jsx("span", { className: "pointer-events-none absolute inset-0 group-hover/result:bg-linear-to-b group-hover/result:from-dc-background-mod-strong group-hover/result:to-dc-background-mod-subtle" }), _jsx("span", { className: "absolute top-1 right-1 -translate-y-2.5 opacity-0 transition duration-200 group-focus-within/result:translate-y-0 group-focus-within/result:opacity-100 group-hover/result:translate-y-0 group-hover/result:opacity-100", children: _jsx(GifFavoriteButton, { defaultFavorite: favorite, onChange: onFavoriteChange }) })] }));
}
function GifPickerMedia({ src }) {
    const className = 'size-full object-cover';
    return /\.(?:mp4|webm)(?:$|\?)/i.test(src) ? _jsx("video", { className: className, src: src, autoPlay: true, loop: true, muted: true, playsInline: true, "aria-hidden": true }) : _jsx("img", { className: className, src: src, alt: "" });
}
