import { useState } from 'react';
import { cn } from '#utils';
import { movePickerFocus, ThemePickerTile } from '#components/theme-picker';
import blurpleTwilightImage from '#assets/app-icons/blurple-twilight.webp';
import blurpleImage from '#assets/app-icons/blurple.webp';
import ceramicImage from '#assets/app-icons/ceramic.webp';
import charcoalImage from '#assets/app-icons/charcoal.webp';
import colorWaveImage from '#assets/app-icons/color-wave.webp';
import d64Image from '#assets/app-icons/d64.webp';
import fumingImage from '#assets/app-icons/fuming.webp';
import galacticChromeImage from '#assets/app-icons/galactic-chrome.webp';
import gamingImage from '#assets/app-icons/gaming.webp';
import gothImage from '#assets/app-icons/goth.webp';
import holoImage from '#assets/app-icons/holo.webp';
import inRainbowsImage from '#assets/app-icons/in-rainbows.webp';
import mainframeImage from '#assets/app-icons/mainframe.webp';
import mateyImage from '#assets/app-icons/matey.webp';
import midnightPrismImage from '#assets/app-icons/midnight-prism.webp';
import pastelImage from '#assets/app-icons/pastel.webp';
import prismaticWavesImage from '#assets/app-icons/prismatic-waves.webp';
import sakuraImage from '#assets/app-icons/sakura.webp';
import sherbetDreamsicleImage from '#assets/app-icons/sherbet-dreamsicle.webp';
import sunsetAveImage from '#assets/app-icons/sunset-ave.webp';
import tacticalImage from '#assets/app-icons/tactical.webp';
import uwuImage from '#assets/app-icons/uwu.webp';
import whamImage from '#assets/app-icons/wham.webp';

export interface AppIconPickerIcon {
  /** The name in the tooltip of the tile. It must be unique, because the picker uses it as the value. */
  readonly name: string;
  /** The URL of a square picture that fills the tile. */
  readonly image: string;
  /** Draws a lock in the corner. The icon can still be clicked. */
  readonly locked?: boolean;
}

export const APP_ICON_PICKER_ICONS: readonly AppIconPickerIcon[] = [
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

export interface AppIconPickerProps {
  /** The icons to choose from. Without it, the picker shows Discord's own. */
  icons?: readonly AppIconPickerIcon[];
  /** The name of the icon that is selected at first. Without it, the first icon is. */
  defaultValue?: string;
  /** Called with the name of the icon that was clicked. */
  onSelect?: (name: string) => void;
  /** Classes for the row of icons. */
  className?: string;
}

export function AppIconPicker({ icons = APP_ICON_PICKER_ICONS, defaultValue = icons[0]?.name, onSelect, className }: AppIconPickerProps) {
  const [selected, setSelected] = useState(defaultValue);
  return (
    <div role="radiogroup" aria-orientation="horizontal" onKeyDown={movePickerFocus} aria-label="App Icon" className={cn('flex flex-wrap gap-2', className)}>
      {icons.map(({ name, image, locked }, index) => (
        <ThemePickerTile
          key={name}
          tabIndex={index === 0 ? 0 : undefined}
          label={name}
          selected={name === selected}
          locked={locked}
          className="shadow-[0_0_2px_var(--dc-interactive-text)]"
          onClick={() => {
            setSelected(name);
            onSelect?.(name);
          }}
        >
          <img src={image} alt="" className="w-full" />
        </ThemePickerTile>
      ))}
    </div>
  );
}
