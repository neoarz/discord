import { useId, useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { SERVER_TAG_BADGES, type ServerTagDrawing, type ServerTagShade } from './server-tag-badges';

export type ServerTagBadge = keyof typeof SERVER_TAG_BADGES;

export interface ServerTagDetails {
  /** The text of the tag. Discord allows up to four characters. */
  name: string;
  /** The small drawing before the text. */
  badge?: ServerTagBadge;
  /** Your own colors for the badge, as `#rrggbb`. The second is for badges with two colors. Without them, it has the colors Discord starts with. */
  badgeColors?: readonly [primary: string, secondary?: string];
  /** The URL of a picture in place of `badge`, such as one from Discord's servers. When it does not load, only the text is drawn. */
  image?: string;
}

export interface ServerTagProps extends ServerTagDetails, Omit<ComponentProps<'span'>, 'children'> {
  /** `sm` stands beside a name, `md` is the larger pill on a profile. */
  size?: 'sm' | 'md';
  /** Draws it faded, as beside the name of a direct message that you muted. */
  muted?: boolean;
}

export function ServerTag({ name, badge, badgeColors, image, size = 'sm', muted, className, onClick, onKeyDown, ...props }: ServerTagProps) {
  const [failedImage, setFailedImage] = useState<string>();
  return (
    <span
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={onClick ? (event) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || (event.key !== 'Enter' && event.key !== ' ')) return;
        event.preventDefault();
        event.currentTarget.click();
      } : onKeyDown}
      className={cn(
        'relative -mt-0.5 inline-flex shrink-0 items-center rounded-[4px] bg-dc-background-mod-strong px-1 align-middle font-dc text-[12px]/[16px] font-semibold text-dc-text select-none',
        onClick && 'dc-focus-ring cursor-pointer transition-[background] duration-100 ease-[ease-in-out] hover:bg-dc-background-mod-muted',
        size === 'md' && 'mt-0 h-6 font-normal rounded-[8px] border border-dc-border-muted bg-dc-background-mod-subtle px-2',
        size === 'md' && onClick && 'transition-colors duration-50 ease-in hover:bg-dc-background-mod-strong hover:duration-150 hover:ease-out',
        muted && 'opacity-30',
        className,
      )}
      {...props}
    >
      <span className="flex max-w-[70px] items-center overflow-hidden whitespace-nowrap">
        {image && failedImage !== image && <img className="mr-0.5 size-3.5 shrink-0" src={image} alt="" onError={() => setFailedImage(image)} />}
        {badge && !image && <ServerTagBadgeIcon badge={badge} colors={badgeColors} />}
        <span className="sr-only">Server Tag: {name}</span>
        <span aria-hidden>{name}</span>
      </span>
    </span>
  );
}

function ServerTagBadgeIcon({ badge, colors }: { badge: ServerTagBadge; colors: ServerTagProps['badgeColors'] }) {
  const gradient = useId();
  const drawing: ServerTagDrawing = SERVER_TAG_BADGES[badge];
  const primary = shadesOf(drawing.primary, colors?.[0]);
  const secondary = shadesOf(drawing.secondary ?? [], colors?.[1]);
  const colorOf = (fill: string) => {
    if (fill === 'gradient') return `url(#${gradient})`;
    if (fill.startsWith('p')) return primary[Number(fill.slice(1))];
    if (fill.startsWith('s')) return secondary[Number(fill.slice(1))];
    return fill;
  };
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="mr-0.5 size-3.5 shrink-0">
      {drawing.paths.map(([fill, d, extras], index) => <path key={index} d={d} fill={colorOf(fill)} {...extras} />)}
      {drawing.paths.some(([fill]) => fill === 'gradient') && (
        <radialGradient id={gradient} cx="0.75" cy="0.5" r="1" fx="0.75" fy="0.5">
          <stop stopColor={primary[1]} offset="30%" />
          <stop stopColor={secondary[1]} offset="70%" />
        </radialGradient>
      )}
    </svg>
  );
}

function shadesOf(shades: readonly ServerTagShade[], tint: string | undefined): readonly string[] {
  if (!tint) return shades.map(([color]) => color);
  if (!/^#[\da-f]{6}$/i.test(tint)) return shades.map(() => '#000');
  const channels = [1, 3, 5].map((start) => parseInt(tint.slice(start, start + 2), 16));
  const luminance = luminanceOf(channels);
  return shades.map(([, own, base, weight]) => withLuminance(channels, (own * base + luminance * weight) / (base + weight)));
}

function luminanceOf(channels: readonly number[]): number {
  const [red = 0, green = 0, blue = 0] = channels.map((channel) => {
    const value = channel / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function withLuminance(channels: readonly number[], luminance: number): string {
  const goal = luminanceOf(channels) > luminance ? 0 : 255;
  let low = 0;
  let high = 1;
  let mixed = channels;
  for (let step = 0; step < 20; step++) {
    const amount = (low + high) / 2;
    mixed = channels.map((channel) => channel + (goal - channel) * amount);
    const isPastGoal = goal === 0 ? luminanceOf(mixed) < luminance : luminanceOf(mixed) > luminance;
    if (isPastGoal) high = amount;
    else low = amount;
  }
  return `rgb(${mixed.map(Math.round).join(' ')})`;
}
