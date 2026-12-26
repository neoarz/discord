type Rgb = readonly [number, number, number];

/** Discord's own rule for the colors of a name: lighter or darker in up to ten steps, until the contrast is reached. */
export function readableColor(color: string, background: string, minContrast: number): string {
  const foreground = parseHex(color);
  const behind = parseHex(background);
  if (!foreground || !behind) return color;
  const step = luminance(behind) <= 0.5 ? 0.05 : -0.05;
  const [hue, saturation, start] = toHsl(foreground);
  let lightness = start;
  for (let count = 0; count < 10 && contrast(toRgb(hue, saturation, lightness), behind) < minContrast; count++) {
    if (step > 0 ? lightness >= 0.95 : lightness <= 0.05) break;
    lightness += step;
  }
  return lightness === start ? color : `rgb(${toRgb(hue, saturation, Math.min(1, Math.max(0, lightness))).map((channel) => Math.round(channel * 255)).join(' ')})`;
}

function parseHex(color: string): Rgb | undefined {
  const [, red, green, blue] = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color) ?? [];
  if (!red || !green || !blue) return undefined;
  return [parseInt(red, 16) / 255, parseInt(green, 16) / 255, parseInt(blue, 16) / 255];
}

function luminance(color: Rgb): number {
  const [red, green, blue] = color.map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (red ?? 0) + 0.7152 * (green ?? 0) + 0.0722 * (blue ?? 0);
}

function contrast(first: Rgb, second: Rgb): number {
  const [low, high] = [luminance(first), luminance(second)].sort((a, b) => a - b);
  return ((high ?? 0) + 0.05) / ((low ?? 0) + 0.05);
}

function toHsl([red, green, blue]: Rgb): Rgb {
  const max = Math.max(red, green, blue);
  const spread = max - Math.min(red, green, blue);
  const lightness = max - spread / 2;
  if (spread === 0) return [0, 0, lightness];
  const sector = max === red ? ((green - blue) / spread) % 6 : max === green ? (blue - red) / spread + 2 : (red - green) / spread + 4;
  return [(sector * 60 + 360) % 360, spread / (1 - Math.abs(2 * lightness - 1)), lightness];
}

function toRgb(hue: number, saturation: number, lightness: number): Rgb {
  const channel = (offset: number) => {
    const position = (offset + hue / 30) % 12;
    return lightness - saturation * Math.min(lightness, 1 - lightness) * Math.max(-1, Math.min(position - 3, 9 - position, 1));
  };
  return [channel(0), channel(8), channel(4)];
}
