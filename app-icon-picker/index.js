'use client';
import { jsx as _jsx } from "react/jsx-runtime";
import { useState } from 'react';
import { cn } from '../utils.js';
import { movePickerFocus, ThemePickerTile } from '../theme-picker/index.js';
import blurpleTwilightImage from '../assets/app-icons/blurple-twilight.js';
import blurpleImage from '../assets/app-icons/blurple.js';
import ceramicImage from '../assets/app-icons/ceramic.js';
import charcoalImage from '../assets/app-icons/charcoal.js';
import colorWaveImage from '../assets/app-icons/color-wave.js';
import d64Image from '../assets/app-icons/d64.js';
import fumingImage from '../assets/app-icons/fuming.js';
import galacticChromeImage from '../assets/app-icons/galactic-chrome.js';
import gamingImage from '../assets/app-icons/gaming.js';
import gothImage from '../assets/app-icons/goth.js';
import holoImage from '../assets/app-icons/holo.js';
import inRainbowsImage from '../assets/app-icons/in-rainbows.js';
import mainframeImage from '../assets/app-icons/mainframe.js';
import mateyImage from '../assets/app-icons/matey.js';
import midnightPrismImage from '../assets/app-icons/midnight-prism.js';
import pastelImage from '../assets/app-icons/pastel.js';
import prismaticWavesImage from '../assets/app-icons/prismatic-waves.js';
import sakuraImage from '../assets/app-icons/sakura.js';
import sherbetDreamsicleImage from '../assets/app-icons/sherbet-dreamsicle.js';
import sunsetAveImage from '../assets/app-icons/sunset-ave.js';
import tacticalImage from '../assets/app-icons/tactical.js';
import uwuImage from '../assets/app-icons/uwu.js';
import whamImage from '../assets/app-icons/wham.js';
export const APP_ICON_PICKER_ICONS = [
    { name: 'Blurple (Default)', image: blurpleImage },
    { name: 'Goth', image: gothImage },
    { name: 'WHAM', image: whamImage },
    { name: 'Charcoal', image: charcoalImage },
    { name: 'Ceramic', image: ceramicImage },
    { name: 'Pastel', image: pastelImage },
    { name: 'Matey', image: mateyImage },
    { name: 'Tactical', image: tacticalImage },
    { name: 'Sunset Ave', image: sunsetAveImage },
    { name: 'Galactic Chrome', image: galacticChromeImage },
    { name: 'Holo', image: holoImage },
    { name: 'Sakura', image: sakuraImage },
    { name: 'Sherbet Dreamsicle', image: sherbetDreamsicleImage },
    { name: 'Gaming', image: gamingImage },
    { name: 'Mainframe', image: mainframeImage },
    { name: 'Prismatic Waves', image: prismaticWavesImage },
    { name: 'uwu~', image: uwuImage },
    { name: 'Fuming', image: fumingImage },
    { name: 'D64', image: d64Image },
    { name: 'Blurple Twilight', image: blurpleTwilightImage },
    { name: 'In Rainbows', image: inRainbowsImage },
    { name: 'Midnight Prism', image: midnightPrismImage },
    { name: 'Color Wave', image: colorWaveImage },
];
export function AppIconPicker({ icons = APP_ICON_PICKER_ICONS, defaultValue = icons[0]?.name, onSelect, className }) {
    const [selected, setSelected] = useState(defaultValue);
    return (_jsx("div", { role: "radiogroup", "aria-orientation": "horizontal", onKeyDown: movePickerFocus, "aria-label": "App Icon", className: cn('flex flex-wrap gap-2', className), children: icons.map(({ name, image, locked }, index) => (_jsx(ThemePickerTile, { tabIndex: index === 0 ? 0 : undefined, label: name, selected: name === selected, locked: locked, className: "shadow-[0_0_2px_var(--dc-interactive-text)]", onClick: () => {
                setSelected(name);
                onSelect?.(name);
            }, children: _jsx("img", { src: image, alt: "", className: "w-full" }) }, name))) }));
}
