import type { ComponentProps, CSSProperties } from 'react';
import { cn } from '#utils';
import { readableColor } from './display-name-color';

const GRADIENT = 'bg-clip-text [-webkit-text-fill-color:transparent]';
const COPY = "before:absolute before:truncate before:content-[attr(data-discord-name)] before:bg-clip-text before:[-webkit-text-fill-color:transparent]";

const EFFECTS = {
  solid: 'text-(--dc-name)',
  gradient: [GRADIENT, 'bg-[linear-gradient(to_bottom_right,var(--dc-name-stops))]'],
  prism: [GRADIENT, 'bg-[linear-gradient(90deg,var(--dc-name-stops))]'],
  neon: 'relative z-0 -m-[calc(4px+0.12em)] p-[calc(4px+0.12em)] text-white [-webkit-text-stroke:calc(1px+0.04em)_hsl(from_var(--dc-name)_h_calc(s*1.2)_min(60,l+10))] [paint-order:stroke_fill] [text-shadow:0_0_calc(4px+0.12em)_var(--dc-name)]',
  toon: [
    COPY,
    'relative -mx-[calc(1.6px+0.04em)] -mb-[calc(1.6px+0.04em)] px-[calc(1.6px+0.04em)] pb-[calc(1.6px+0.04em)] text-(--dc-name-outline) [--dc-name-outline:hsl(from_var(--dc-name)_h_s_max(12,l*0.4))] [-webkit-text-stroke:calc(1.6px+0.04em)_var(--dc-name-outline)] [paint-order:stroke_fill]',
    'before:inset-0 before:px-[calc(1.6px+0.04em)] before:bg-size-[100%_400%] before:[-webkit-text-stroke:0_transparent]',
    'before:bg-[linear-gradient(180deg,#fff_0,var(--dc-name-lighter)_8%,var(--dc-name-light)_15%,var(--dc-name)_25%,var(--dc-name-lighter)_45%,var(--dc-name)_55%,#fff_75%,var(--dc-name-lighter)_83%,var(--dc-name-light)_90%,var(--dc-name)_100%)]',
  ],
  pop: [
    COPY,
    'relative isolate -mb-[calc(1.2px+0.12em)] -ml-[calc(1.2px+0.04em)] pb-[calc(1.2px+0.12em)] pl-[calc(1.2px+0.04em)] text-white [-webkit-text-stroke:calc(1.2px+0.04em)_hsl(from_var(--dc-name)_h_s_calc(l*0.2))] [paint-order:stroke_fill]',
    'before:top-0 before:left-0 before:-z-1 before:w-[calc(100%-1.2px-0.04em)] before:bg-size-[200%_200%] before:bg-position-[100%_0] before:pl-[calc(1.2px+0.04em)] before:[-webkit-text-stroke:calc(1.2px+0.04em)_transparent] before:[transform:translateY(0.08em)]',
    'before:bg-[linear-gradient(to_bottom_left,var(--dc-name-light)_6%,var(--dc-name)_20%,var(--dc-name)_50%,var(--dc-name-light)_56%,var(--dc-name)_70%)]',
  ],
  gummy: 'relative [font-kerning:none] [font-variant-ligatures:none]',
} as const;

const ANIMATED: Readonly<Partial<Record<keyof typeof EFFECTS, string>>> = {
  gummy: 'motion-safe:-my-[0.12em] motion-safe:py-[0.12em]',
  neon: 'motion-safe:animate-[dc-name-neon_4s_cubic-bezier(.24,.31,.36,.93)_infinite]',
  toon: 'motion-safe:before:animate-[dc-name-toon_4s_cubic-bezier(.44,.29,.48,1)_infinite]',
  pop: 'motion-safe:animate-[dc-name-pop_4s_cubic-bezier(.44,.29,.48,1)_infinite] motion-safe:before:animate-[dc-name-pop-shadow_4s_cubic-bezier(.44,.29,.48,1)_infinite]',
  prism: 'motion-safe:animate-[dc-name-prism_2s_linear_infinite]',
};

const FONTS = {
  tempo: "font-['Tempo','gg_sans',Arial,sans-serif] tracking-[.03em]",
  sakura: "font-['Sakura','gg_sans',Arial,sans-serif] tracking-[.04em]",
  jellybean: "font-['Jellybean','gg_sans',Arial,sans-serif]",
  modern: "font-['Modern','gg_sans',Arial,sans-serif] tracking-[.01em]",
  medieval: "font-['Medieval','gg_sans',Arial,sans-serif] tracking-[.02em]",
  '8bit': "font-['8Bit','gg_sans',Arial,sans-serif] tracking-[.02em]",
  vampyre: "font-['Vampyre','gg_sans',Arial,sans-serif] tracking-[.01em]",
  'monkey-bars': "font-['Monkey_Bars','gg_sans',Arial,sans-serif]",
  mainframe: "font-['Mainframe','gg_sans',Arial,sans-serif] tracking-[.03em]",
  headbang: "font-['Headbang','gg_sans',Arial,sans-serif]",
  journal: "font-['Journal','gg_sans',Arial,sans-serif]",
} as const;

const FIRST_COLORS = {
  solid: ['var(--dc-text)'],
  gradient: ['#2aaea6', '#ffc490'],
  neon: ['#691ded'],
  toon: ['#f42098'],
  pop: ['#0fcf86'],
  prism: ['#fe9242', '#35ed7e', '#ffe047', '#ff4cd2', '#5865f2'],
  gummy: ['#e9a9d5', '#a9ddf0', '#b9a7ee', '#b9eacb'],
} as const satisfies Record<keyof typeof EFFECTS, readonly string[]>;

const BACKGROUNDS = { ash: '#36373e', light: '#fbfbfb', dark: '#202024', onyx: '#000000' } as const;
const THEMED_COLOR = '[--dc-name:var(--dc-name-ash)] dc-light:[--dc-name:var(--dc-name-on-light)] dc-dark:[--dc-name:var(--dc-name-on-dark)] dc-onyx:[--dc-name:var(--dc-name-onyx)]';
const THEMED_STOPS = '[--dc-name-stops:var(--dc-name-stops-ash)] dc-light:[--dc-name-stops:var(--dc-name-stops-light)] dc-dark:[--dc-name-stops:var(--dc-name-stops-dark)] dc-onyx:[--dc-name-stops:var(--dc-name-stops-onyx)]';

export interface DisplayNameProps extends Omit<ComponentProps<'span'>, 'color' | 'children'> {
  /** The name as plain text. */
  children: string;
  /** The color of the highest role, as any CSS color. Two or three colors make a gradient. Ignored when `effect` is set. */
  roleColor?: string | readonly string[];
  /** Draws the moving glow that a role gradient has while you point at the message. Needs two or more colors in `roleColor`. */
  glowing?: boolean;
  /** The Nitro style of the name. It replaces `roleColor`. */
  effect?: keyof typeof EFFECTS;
  /** The colors of the `effect`. Leave them out or pass an empty list for the colors Discord starts with. */
  colors?: readonly string[];
  /** The Nitro font of the name. Without one it is gg sans. */
  font?: keyof typeof FONTS;
  /** Moves the `effect`, as Discord does while you point at the row. `solid` and `gradient` do not move. */
  animated?: boolean;
}

export type DisplayNameStyle = Pick<DisplayNameProps, 'effect' | 'colors' | 'font'>;

type Variables = CSSProperties & Record<`--${string}`, string | undefined>;

export function DisplayName({ children, roleColor, glowing, effect, colors: suppliedColors, font, animated, className: ownClass, style, ...props }: DisplayNameProps) {
  const className = cn(font && ['[font-synthesis:none]', FONTS[font]], ownClass);
  if (!effect) return <RoleName roleColor={roleColor} glowing={glowing} className={className} style={style} {...props}>{children}</RoleName>;
  const colors = suppliedColors?.length ? suppliedColors : FIRST_COLORS[effect];
  const stops = effect === 'prism' ? prismStops : gradientStops;
  const readable = (background: string) => colors.map((color) => effectColor(color, background, effect));
  const variables: Variables = {
    ...themedColor(colors[0] ?? '#5865f2', effect),
    '--dc-name-light': 'hsl(from var(--dc-name) h s calc(l * 1.2))',
    '--dc-name-lighter': 'hsl(from var(--dc-name) h s calc(l * 1.6))',
    '--dc-name-stops-ash': stops(readable(BACKGROUNDS.ash)),
    '--dc-name-stops-light': stops(readable(BACKGROUNDS.light)),
    '--dc-name-stops-dark': stops(readable(BACKGROUNDS.dark)),
    '--dc-name-stops-onyx': stops(readable(BACKGROUNDS.onyx)),
  };
  return (
    <span className={cn('relative z-0 inline-flex max-w-full min-w-0 text-dc-text-strong', THEMED_COLOR, THEMED_STOPS, className)} style={{ ...variables, ...style }} {...props}>
      <span className={cn('min-w-0 flex-1 truncate', EFFECTS[effect], animated && ANIMATED[effect])} style={prismSize(effect, children)} data-discord-name={children}>
        {effect === 'gummy' ? (
          <>
            <span className="sr-only">{children}</span>
            <span aria-hidden><GummyLetters name={children} colors={colors} animated={animated} /></span>
          </>
        ) : nameWithEmoji(children, effect === 'toon')}
      </span>
    </span>
  );
}

function effectColor(color: string, background: string, effect: DisplayNameProps['effect']): string {
  return readableColor(color, effect === 'toon' ? '#333333' : background, effect === 'gradient' || effect === 'prism' ? 2.5 : 3);
}

function themedColor(color: string, effect: DisplayNameProps['effect']): Variables {
  return {
    '--dc-name-ash': effectColor(color, BACKGROUNDS.ash, effect),
    '--dc-name-on-light': effectColor(color, BACKGROUNDS.light, effect),
    '--dc-name-on-dark': effectColor(color, BACKGROUNDS.dark, effect),
    '--dc-name-onyx': effectColor(color, BACKGROUNDS.onyx, effect),
  };
}

function gradientStops(colors: readonly string[]): string {
  return [...colors, ...(colors.length === 1 ? colors : [])].map((color, index, all) => `${color} ${10 + (80 * index) / (all.length - 1)}%`).join(', ');
}

/** The first color comes again at the end, so that the pattern repeats without a seam. */
function prismStops(colors: readonly string[]): string {
  return [...colors, ...colors.slice(0, 1)].map((color, index) => `${color} ${(100 * index) / colors.length}%`).join(', ');
}

function prismSize(effect: DisplayNameProps['effect'], name: string): Variables {
  return effect === 'prism' ? { '--dc-name-cycle': `max(${name.length}ch, 38px)`, backgroundSize: 'var(--dc-name-cycle) auto' } : {};
}

const EMOJI = /\p{Regional_Indicator}{2}|(?![#*\d](?!\uFE0F?\u20E3))\p{Emoji}/u;

function nameWithEmoji(name: string, toon = false) {
  if (!EMOJI.test(name)) return name;
  const parts = [];
  let start = 0;
  for (const { segment, index } of new Intl.Segmenter().segment(name)) {
    if (!EMOJI.test(segment)) continue;
    if (start < index) parts.push(name.slice(start, index));
    parts.push(<span key={index} className={cn('[-webkit-text-fill-color:initial]', toon && 'relative z-1')}>{segment}</span>);
    start = index + segment.length;
  }
  if (start < name.length) parts.push(name.slice(start));
  return parts;
}

/** Emoji keep their own colors and do not count for the next letter. */
function GummyLetters({ name, colors, animated }: { name: string; colors: readonly string[]; animated?: boolean }) {
  const letters = Array.from(new Intl.Segmenter().segment(name), ({ segment }) => segment);
  const isColored = (letter: string) => letter.trim() !== '' && !EMOJI.test(letter);
  return letters.map((letter, index) => {
    const position = letters.slice(0, index).filter(isColored).length;
    const color = isColored(letter) ? colors[position % colors.length] : undefined;
    if (!color) return <span key={index}>{letter}</span>;
    return (
      <span
        key={index}
        className={cn('text-(--dc-name)', THEMED_COLOR, animated && 'inline-block motion-safe:animate-[dc-name-gummy_4s_cubic-bezier(.44,.29,.48,1)_infinite]')}
        style={{ ...themedColor(color, 'gummy'), animationDelay: `${position * 50}ms` }}
      >
        {letter}
      </span>
    );
  });
}

function RoleName({ children, roleColor, glowing, className, style, ...props }: Omit<DisplayNameProps, 'effect' | 'colors' | 'font' | 'animated'>) {
  const colors = [roleColor ?? []].flat();
  if (colors.length < 2) return <span className={cn('text-dc-text-strong', className)} style={{ color: colors[0], ...style }} {...props}>{children}</span>;
  return (
    <span
      className={cn(
        'relative z-0 bg-size-[100px_auto] dc-light:brightness-85', GRADIENT,
        "after:absolute after:inset-0 after:-z-1 after:bg-inherit after:bg-clip-text after:opacity-0 after:blur-[4px] after:transition-opacity after:duration-100 after:content-[attr(data-discord-name)_/_'']",
        glowing && 'motion-safe:animate-[dc-name-gradient_1.5s_linear_infinite] after:opacity-70',
        className,
      )}
      style={{ backgroundImage: `linear-gradient(to right, ${[...colors, colors[0]].join(', ')})`, ...style }}
      data-discord-name={children}
      {...props}
    >
      {nameWithEmoji(children)}
    </span>
  );
}
