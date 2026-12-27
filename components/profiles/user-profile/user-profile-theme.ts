import type { CSSProperties } from 'react';

export type UserProfileColors = readonly [primary: string, secondary: string];

type Rgb = readonly [red: number, green: number, blue: number];

function toRgb(hex: string): Rgb {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function brightness([red, green, blue]: Rgb): number {
  return (0.299 * red + 0.587 * green + 0.114 * blue) / 255;
}

/** Undefined for a grey. */
function hue([red, green, blue]: Rgb): number | undefined {
  const max = Math.max(red, green, blue);
  const range = max - Math.min(red, green, blue);
  if (range === 0) return undefined;
  if (max === red) return (60 * ((green - blue) / range) + 360) % 360;
  if (max === green) return 60 * ((blue - red) / range + 2);
  return 60 * ((red - green) / range + 4);
}

const BUTTON = 'var(--dc-profile-button)';

const DARK = {
  '--dc-text': '#fffffff5', '--dc-text-muted': '#ffffffc2', '--dc-text-subtle': '#ffffffe0',
  '--dc-user-profile-overlay-background': '#97979f29', '--dc-user-profile-overlay-background-hover': '#97979f33',
  '--dc-user-profile-border': '#ffffff14', '--dc-user-profile-background-hover': '#ffffff0a',
  '--dc-control-secondary-background': '#ffffff14', '--dc-control-secondary-background-hover': '#ffffff29', '--dc-control-secondary-background-active': '#ffffff1f',
  '--dc-control-primary-background': BUTTON, '--dc-control-primary-background-hover': `color-mix(in srgb, ${BUTTON} 90%, #000)`, '--dc-control-primary-background-active': `color-mix(in srgb, ${BUTTON} 80%, #000)`,
  '--dc-profile-overlay': '#00000099', '--dc-profile-bubble-border': 'var(--dc-border-strong)',
  '--dc-profile-modal': 'hsl(from color-mix(in lab, var(--dc-profile-primary), var(--dc-profile-secondary)) h s clamp(0, l, 10))',
} as const;

const LIGHT = {
  '--dc-text': '#000000f5', '--dc-text-muted': '#000000c2', '--dc-text-subtle': '#000000e0',
  '--dc-user-profile-overlay-background': '#ffffff3d', '--dc-user-profile-overlay-background-hover': '#ffffff5c',
  '--dc-user-profile-border': '#00000014', '--dc-user-profile-background-hover': '#00000014',
  '--dc-control-secondary-background': '#ffffffb8', '--dc-control-secondary-background-hover': '#ffffffeb', '--dc-control-secondary-background-active': '#ffffffd6',
  '--dc-control-primary-background': BUTTON, '--dc-control-primary-background-hover': `color-mix(in srgb, ${BUTTON} 90%, #fff)`, '--dc-control-primary-background-active': `color-mix(in srgb, ${BUTTON} 80%, #fff)`,
  '--dc-profile-overlay': '#ffffff99',
  '--dc-profile-modal': 'hsl(from color-mix(in lab, var(--dc-profile-primary), var(--dc-profile-secondary)) h s clamp(80, l, 100))',
} as const;

function linear(channel: number): number {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance([red, green, blue]: Rgb): number {
  return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
}

const DELTA = 6 / 29;
const WHITE = [0.95047, 1, 1.08883] as const;

function shiftLightness(color: Rgb, amount: number): Rgb {
  const [red, green, blue] = [linear(color[0]), linear(color[1]), linear(color[2])];
  const toLab = (value: number) => (value > DELTA ** 3 ? Math.cbrt(value) : value / (3 * DELTA ** 2) + 4 / 29) + amount / 116;
  const fromLab = (value: number) => (value > DELTA ? value ** 3 : 3 * DELTA ** 2 * (value - 4 / 29));
  const x = fromLab(toLab((0.4124564 * red + 0.3575761 * green + 0.1804375 * blue) / WHITE[0])) * WHITE[0];
  const y = fromLab(toLab(0.2126729 * red + 0.7151522 * green + 0.072175 * blue));
  const z = fromLab(toLab((0.0193339 * red + 0.119192 * green + 0.9503041 * blue) / WHITE[2])) * WHITE[2];
  const channel = (value: number) => Math.min(Math.max(255 * (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055), 0), 255);
  return [channel(3.2404542 * x - 1.5371385 * y - 0.4985314 * z), channel(-0.969266 * x + 1.8760108 * y + 0.041556 * z), channel(0.0556434 * x - 0.2040259 * y + 1.0572252 * z)];
}

/** The first color, darker or lighter in steps until its contrast with white text is between 7 and 10. Some colors never get there, so it stops. */
function buttonColor(primary: Rgb): string {
  let color = primary;
  for (let step = 0; step < 100; step += 1) {
    const contrast = 1.05 / (luminance(color) + 0.05);
    if (contrast >= 7 && contrast <= 10) break;
    color = shiftLightness(color, contrast < 7 ? -18 : 18);
  }
  return `#${color.map((value) => Math.round(value).toString(16).padStart(2, '0')).join('')}`;
}

export interface UserProfileTheme {
  /** A profile with dark colors is dark in the light theme too, and the other way round. */
  readonly theme: 'light' | 'dark';
  readonly style: CSSProperties;
}

const BORDERS = {
  dark: { '--dc-border-muted': '#97979f0a', '--dc-border-subtle': '#97979f1f', '--dc-border-normal': '#97979f33', '--dc-border-strong': '#97979f70', '--dc-control-secondary-border': '#97979f0a' },
  light: { '--dc-border-muted': '#97979f33', '--dc-border-subtle': '#97979f47', '--dc-border-normal': '#97979f66', '--dc-border-strong': '#97979f85', '--dc-control-secondary-border': '#97979f33' },
} as const;

const TEXTS = {
  dark: { strong: '#fbfbfb', subtle: '#abacb2', muted: '#96979e', brand: '#798df9', link: '#4d96ee' },
  light: { strong: '#28282d', subtle: '#595a63', muted: '#6c6d76', brand: '#525fe0', link: '#006dd4' },
} as const;

function tints(primary: Rgb, secondary: Rgb, theme: 'light' | 'dark'): Record<string, string> {
  const [darker, lighter] = luminance(primary) > luminance(secondary) ? [secondary, primary] : [primary, secondary];
  const lightHue = hue(lighter);
  const darkHue = hue(darker) || lightHue;
  const [textHue, baseHue] = theme === 'dark' ? [lightHue, darkHue] : [darkHue, lightHue];
  const isBlue = textHue !== undefined && textHue >= 200 && textHue <= 300;
  const toColor = (value: number | undefined, lightness: number) => `hsl(${Math.round(value ?? 0)} ${value === undefined ? 0 : 100}% ${lightness}%`;
  const text = `${toColor(textHue, theme === 'dark' ? (isBlue ? 80 : 95) : isBlue ? 25 : 15)})`;
  const base = toColor(baseHue, theme === 'dark' ? 5 : 90);
  const tint = (color: string) => `color-mix(in oklab, ${color} 80%, ${text})`;
  const { strong, subtle, muted, brand, link } = TEXTS[theme];
  return {
    ...Object.fromEntries(Object.entries(BORDERS[theme]).map(([name, color]) => [name, `color-mix(in oklab, ${color} 66.67%, ${base} / ${Number.parseInt(color.slice(7), 16) / 255}))`])),
    '--dc-text-strong': tint(strong), '--dc-interactive-text-active': tint(strong), '--dc-interactive-text-hover': tint(strong), '--dc-icon-strong': tint(strong),
    '--dc-interactive-text': tint(subtle), '--dc-icon-subtle': tint(subtle),
    '--dc-icon-muted': tint(muted), '--dc-text-brand': tint(brand), '--dc-text-link': tint(link),
  };
}

export function userProfileTheme([primary, secondary]: UserProfileColors): UserProfileTheme {
  const colors = [toRgb(primary), toRgb(secondary)] as const;
  const theme = brightness(colors[0]) < 0.5 ? 'dark' : 'light';
  const style: CSSProperties & Record<`--${string}`, string> = {
    '--dc-profile-primary': primary,
    '--dc-profile-secondary': secondary,
    '--dc-profile-button': buttonColor(colors[0]),
    ...(theme === 'dark' ? DARK : LIGHT),
    ...tints(...colors, theme),
  };
  return { theme, style };
}
