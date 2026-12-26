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

const BUTTON = 'lab(from var(--dc-profile-primary) calc(l + var(--dc-profile-button-shift)) a b)';

const DARK = {
  '--dc-text': '#fffffff5', '--dc-text-muted': '#ffffffc2', '--dc-text-subtle': '#ffffffe0',
  '--dc-user-profile-overlay-background': '#97979f29', '--dc-user-profile-overlay-background-hover': '#97979f33',
  '--dc-user-profile-border': '#ffffff14', '--dc-user-profile-background-hover': '#ffffff0a', '--dc-border-subtle': '#ffffff14',
  '--dc-control-secondary-background': '#ffffff14', '--dc-control-secondary-background-hover': '#ffffff29', '--dc-control-secondary-background-active': '#ffffff1f',
  '--dc-control-primary-background': BUTTON, '--dc-control-primary-background-hover': `color-mix(in srgb, ${BUTTON} 90%, #000)`, '--dc-control-primary-background-active': `color-mix(in srgb, ${BUTTON} 80%, #000)`,
  '--dc-profile-overlay': '#00000099', '--dc-profile-bubble-border': 'var(--dc-border-strong)',
  '--dc-profile-modal': 'hsl(from color-mix(in lab, var(--dc-profile-primary), var(--dc-profile-secondary)) h s clamp(0, l, 10))',
} as const;

const LIGHT = {
  '--dc-text': '#000000f5', '--dc-text-muted': '#000000c2', '--dc-text-subtle': '#000000e0',
  '--dc-user-profile-overlay-background': '#ffffff3d', '--dc-user-profile-overlay-background-hover': '#ffffff5c',
  '--dc-user-profile-border': '#00000014', '--dc-user-profile-background-hover': '#00000014', '--dc-border-subtle': '#00000014',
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

/** How much lighter or darker the button is than the first color: in steps, until its contrast with white text is between 4.5 and 7.5. */
function buttonShift(color: Rgb): number {
  const light = luminance(color);
  const lightness = light > 0.008856 ? 116 * Math.cbrt(light) - 16 : 903.3 * light;
  let shift = 0;
  for (let step = 0; step < 100; step += 1) {
    const value = Math.min(Math.max(lightness + shift, 0), 100);
    const contrast = 1.05 / ((value > 8 ? ((value + 16) / 116) ** 3 : value / 903.3) + 0.05);
    if (contrast >= 4.5 && contrast <= 7.5) break;
    shift += contrast < 4.5 ? -18 : 18;
  }
  return shift;
}

export interface UserProfileTheme {
  /** A profile with dark colors is dark in the light theme too, and the other way round. */
  readonly theme: 'light' | 'dark';
  readonly style: CSSProperties;
}

function textTint(primary: Rgb, secondary: Rgb, isDark: boolean): string {
  const [darker, lighter] = luminance(primary) > luminance(secondary) ? [secondary, primary] : [primary, secondary];
  const tint = hue(isDark ? lighter : darker) ?? hue(lighter) ?? 0;
  const isBlue = tint >= 200 && tint <= 300;
  const lightness = isDark ? (isBlue ? 80 : 95) : isBlue ? 25 : 15;
  return `color-mix(in oklab, ${isDark ? '#fbfbfb' : '#28282d'} 75%, hsl(${Math.round(tint)} 100% ${lightness}%))`;
}

export function userProfileTheme([primary, secondary]: UserProfileColors): UserProfileTheme {
  const colors = [toRgb(primary), toRgb(secondary)] as const;
  const isDark = brightness(colors[0]) < 0.5;
  const strong = textTint(...colors, isDark);
  const style: CSSProperties & Record<`--${string}`, string> = {
    '--dc-profile-primary': primary,
    '--dc-profile-secondary': secondary,
    '--dc-profile-button-shift': String(buttonShift(colors[0])),
    ...(isDark ? DARK : LIGHT),
    '--dc-text-strong': strong,
    '--dc-text-brand': strong,
  };
  return { theme: isDark ? 'dark' : 'light', style };
}
