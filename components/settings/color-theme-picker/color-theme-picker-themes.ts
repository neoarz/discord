export interface ColorTheme {
  /** The name in the tooltip of the tile. It must be unique, because the picker uses it as the value. */
  readonly name: string;
  /** Any CSS background, usually a gradient. */
  readonly background: string;
  /** Whether the theme is light or dark. The tile gets a white or a black shade to match. */
  readonly appearance: 'light' | 'dark';
}

export const COLOR_THEME_PICKER_THEMES: readonly ColorTheme[] = [
  { name: 'Mint Apple', background: 'linear-gradient(180deg, #56b69f 6.15%, #63bc61 48.7%, #9eca67 93.07%)', appearance: 'light' },
  { name: 'Citrus Sherbert', background: 'linear-gradient(180deg, #f3b336 31.1%, #ee8558 67.09%)', appearance: 'light' },
  { name: 'Retro Raincloud', background: 'linear-gradient(148.71deg, #3a7ca1 5.64%, #7f7eb9 26.38%, #7f7eb9 49.92%, #3a7ca1 73.12%)', appearance: 'light' },
  { name: 'Hanami', background: 'linear-gradient(38.08deg, #efaab3 3.56%, #efd696 35.49%, #a6daa2 68.78%)', appearance: 'light' },
  { name: 'Sunrise', background: 'linear-gradient(154.19deg, #9f4175 8.62%, #c49064 48.07%, #a6953d 76.04%)', appearance: 'light' },
  { name: 'Cotton Candy', background: 'linear-gradient(180.14deg, #f4abb8 8.5%, #b1c2fc 94.28%)', appearance: 'light' },
  { name: 'LoFi Vibes', background: 'linear-gradient(179.52deg, #a4c0f7 7.08%, #a9e4e8 34.94%, #b0e2b8 65.12%, #cfdfa2 96.23%)', appearance: 'light' },
  { name: 'Desert Khaki', background: 'linear-gradient(38.99deg, #e7dbd0 12.92%, #dfd0b2 32.92%, #e0d6a3 52.11%)', appearance: 'light' },
  { name: 'Sunset', background: 'linear-gradient(141.68deg, #48288c 27.57%, #db7f4b 71.25%)', appearance: 'dark' },
  { name: 'Chroma Glow', background: 'linear-gradient(128.92deg, #0eb5bf 3.94%, #4c0ce0 26.1%, #a308a7 39.82%, #9a53ff 56.89%, #218be0 76.45%)', appearance: 'dark' },
  { name: 'Forest', background: 'linear-gradient(162.27deg, #142215 11.2%, #2d4d39 29.93%, #454c32 48.64%, #5a7c58 67.85%, #a98e4b 83.54%)', appearance: 'dark' },
  { name: 'Crimson Moon', background: 'linear-gradient(64.92deg, #950909 16.17%, #000000 72%)', appearance: 'dark' },
  { name: 'Midnight Blurple', background: 'linear-gradient(48.17deg, #5348ca 11.21%, #140730 61.92%)', appearance: 'dark' },
  { name: 'Mars', background: 'linear-gradient(170.82deg, #895240 14.61%, #8f4343 74.62%)', appearance: 'dark' },
  { name: 'Dusk', background: 'linear-gradient(180deg, #665069 12.84%, #91a3d1 85.99%)', appearance: 'dark' },
  { name: 'Under the Sea', background: 'linear-gradient(179.14deg, #647962 1.91%, #588575 48.99%, #6a8482 96.35%)', appearance: 'dark' },
  { name: 'Retro Storm', background: 'linear-gradient(148.71deg, #3a7ca1 5.64%, #58579a 26.38%, #58579a 49.92%, #3a7ca1 73.12%)', appearance: 'dark' },
  { name: 'Neon Nights', background: 'linear-gradient(180deg, #01a89e 0%, #7d60ba 50%, #b43898 100%)', appearance: 'dark' },
  { name: 'Strawberry Lemonade', background: 'linear-gradient(161.03deg, #af1a6c 18.79%, #c26b20 49.76%, #e7a525 80.72%)', appearance: 'dark' },
  { name: 'Aurora', background: 'linear-gradient(239.16deg, #062053 10.39%, #191fbb 26.87%, #13929a 48.31%, #218573 64.98%, #051a81 92.5%)', appearance: 'dark' },
  { name: 'Sepia', background: 'linear-gradient(69.98deg, #857664 14.14%, #5b4421 60.35%)', appearance: 'dark' },
  { name: 'Blurple Twilight', background: 'linear-gradient(47.61deg, #2c3fe7 11.18%, #261d83 64.54%)', appearance: 'dark' },
];
