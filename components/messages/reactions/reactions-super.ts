import type { CSSProperties } from 'react';

type Rgb = readonly [number, number, number];
interface Hsl { readonly h: number; readonly s: number; readonly l: number }

const DARK_SURFACE: Rgb = [0x36, 0x39, 0x3e];
const LIGHT_SURFACE: Rgb = [255, 255, 255];
const GRAY_SATURATION = 0.1;

function toHsl(hex: string): Hsl {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const range = max - Math.min(r, g, b);
  const l = max - range / 2;
  if (range === 0) return { h: 0, s: 0, l };
  const h = max === r ? ((g - b) / range + 6) % 6 : max === g ? (b - r) / range + 2 : (r - g) / range + 4;
  return { h: h * 60, s: range / (1 - Math.abs(2 * l - 1)), l };
}

function toRgb({ h, s, l }: Hsl): Rgb {
  const channel = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [channel(0), channel(8), channel(4)];
}

function luminance(rgb: Rgb): number {
  const [r, g, b] = rgb.map((value) => (value / 255 <= 0.03928 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4)) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: Rgb, b: Rgb): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y) as [number, number];
  return (high + 0.05) / (low + 0.05);
}

function readable(color: Hsl, surface: Rgb, ratio: number): string {
  const step = luminance(surface) <= 0.5 ? 0.05 : -0.05;
  let { l } = color;
  for (let tries = 0; tries < 10 && contrast(toRgb({ ...color, l }), surface) < ratio; tries++) {
    if (step > 0 ? l >= 0.95 : l <= 0.05) break;
    l += step;
  }
  return toRgb({ ...color, l }).join(' ');
}

export function superReactionStyle(hex: string): CSSProperties {
  const color = toHsl(hex);
  const isGray = color.s < GRAY_SATURATION;
  const lighter = { ...color, l: color.l + 0.6 > 1 ? 0.9 : color.l + 0.6 };
  const darker = { ...color, l: color.l - 0.6 < 0 ? 0.1 : color.l - 0.6 };
  return {
    '--super-dark': readable(darker, DARK_SURFACE, 5),
    '--super-dark-accent': readable(color, DARK_SURFACE, 7),
    '--super-dark-opacity': isGray ? 0.5 : 0.2,
    '--super-light': readable(lighter, LIGHT_SURFACE, 3),
    '--super-light-accent': readable(color, LIGHT_SURFACE, 7),
    '--super-light-opacity': isGray ? 0.35 : 0.1,
  } as CSSProperties;
}
