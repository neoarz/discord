import { Children, useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Badge } from '#components/badge';
import { Button } from '#components/button';

const SIDES = {
  top: { caret: 'top-[calc(100%-1px)]', isVertical: true },
  bottom: { caret: 'bottom-[calc(100%-1px)] rotate-180', isVertical: true },
  left: { caret: '-right-[18px] -rotate-90', isVertical: false },
  right: { caret: '-left-[18px] rotate-90', isVertical: false },
} as const;
const ALIGN_X = { start: 'left-5 -ml-[11px]', center: 'left-1/2 -ml-[11px]', end: 'right-5 -mr-[11px]' } as const;
const ALIGN_Y = { start: 'top-[22px] -mt-[7px]', center: 'top-1/2 -mt-[7px]', end: 'bottom-[22px] -mb-[7px]' } as const;

export const EXPRESSIVE_GRADIENTS = {
  purple: '[--start:var(--dc-expressive-gradient-purple-start)] [--end:var(--dc-expressive-gradient-purple-end)]',
  blue: '[--start:var(--dc-expressive-gradient-blue-start)] [--end:var(--dc-expressive-gradient-blue-end)]',
  green: '[--start:var(--dc-expressive-gradient-green-start)] [--end:var(--dc-expressive-gradient-green-end)]',
  pink: '[--start:var(--dc-expressive-gradient-pink-start)] [--end:var(--dc-expressive-gradient-pink-end)]',
  'nitro-pink': '[--start:var(--dc-expressive-gradient-nitro-pink-start)] [--end:var(--dc-expressive-gradient-nitro-pink-end)]',
  'nitro-green': '[--start:var(--dc-expressive-gradient-nitro-green-start)] [--end:var(--dc-expressive-gradient-nitro-green-end)]',
} as const;

const CARET_GRADIENTS = {
  top: { start: '', center: '', end: '' },
  bottom: {
    start: 'fill-[color-mix(in_oklab,var(--end)_7%,var(--start))]',
    center: 'fill-[color-mix(in_oklab,var(--end)_50%,var(--start))]',
    end: 'fill-[color-mix(in_oklab,var(--end)_98%,var(--start))]',
  },
  left: { start: 'fill-[color-mix(in_oklab,var(--end)_98%,transparent)]', center: 'fill-[color-mix(in_oklab,var(--end)_25%,transparent)]', end: '' },
  right: {
    start: 'fill-[color-mix(in_oklab,var(--start)_98%,transparent)]',
    center: 'fill-[color-mix(in_oklab,var(--start)_25%,transparent)]',
    end: 'fill-[color-mix(in_oklab,var(--start)_25%,transparent)]',
  },
} as const;

const GRADIENT_CLOSE = [
  'size-[30px] border-0 text-dc-icon-strong enabled:hover:bg-transparent enabled:active:bg-transparent',
  'before:absolute before:inset-0 before:rounded-[8px] before:border before:border-transparent before:mix-blend-plus-lighter dc-light:before:mix-blend-difference',
  'before:transition-colors before:duration-50 before:ease-in dc-hover:before:duration-150 dc-hover:before:ease-out',
  'dc-hover:before:border-dc-border-subtle dc-hover:before:bg-dc-control-icon-only-background-hover active:before:bg-dc-control-icon-only-background-active',
];

const CARET_PATH = 'M14.0535 9.39127C12.4557 11.2796 9.54425 11.2796 7.94646 9.39127L1 1Q0 0 1 0L21 0Q22 0 21 1L14.0535 9.39127Z';

export interface PopoverProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The large line. Screen readers use it as the name of the box. */
  title: string;
  /** A short word in a [Badge](/components/badge) above the title, such as `New`. */
  badge?: string;
  /** The URL of a picture at the top. */
  image?: string;
  /** The size of the space for the picture: 144 by 72, 144 by 81 or 160 by 90 pixels. */
  imageSize?: 'sm' | 'md' | 'lg';
  /** A color that fades in from the top. */
  gradient?: keyof typeof EXPRESSIVE_GRADIENTS;
  /** Which side of the button the box is on. The arrow points the other way, toward the button. */
  side?: keyof typeof SIDES;
  /** Where the arrow is along its edge of the box. */
  align?: keyof typeof ALIGN_X;
  /** A link on a line of its own under the text. With `href` it opens in a new tab. */
  link?: PopoverLink;
  /** The buttons at the bottom, below each other. */
  actions?: ReactNode;
  /** Called by the close button, which is always there. */
  onClose?: () => void;
}

export interface PopoverLink {
  /** The words of the link, such as `Learn more`. */
  text: string;
  /** Where it goes. */
  href?: string;
  /** Called when it is clicked. */
  onClick?: () => void;
}

export function Popover({ title, badge, image, imageSize = 'md', gradient, side = 'top', align = 'center', link, actions, onClose, className, children, ...props }: PopoverProps) {
  const { caret, isVertical } = SIDES[side];
  const caretId = useId();
  return (
    <div
      role="dialog"
      aria-label={title}
      className={cn('relative isolate w-60 rounded-[12px] bg-dc-background-surface-high p-4 text-center font-dc shadow-[inset_0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-high)]', gradient && EXPRESSIVE_GRADIENTS[gradient], className)}
      {...props}
    >
      {gradient && <span className="absolute inset-x-0 top-0 bottom-2/5 -z-1 rounded-[inherit] bg-linear-to-r/oklab from-(--start) to-(--end) mask-[radial-gradient(100%_100%_at_50%_100%,transparent_60%,#000_100%)]" />}
      <Button size="sm" icon="x-large" aria-label="Close" className={cn('absolute top-1 right-1 z-2', gradient && GRADIENT_CLOSE)} onClick={onClose} />
      {image && (
        <div className={cn('relative mx-auto mt-4 mb-5 flex w-full max-w-36 items-center justify-center', imageSize === 'sm' ? 'aspect-2/1' : 'aspect-video', imageSize === 'lg' && 'max-w-40')}>
          <img className="absolute max-h-full max-w-full" src={image} alt="" />
        </div>
      )}
      <div className="my-5 flex flex-col items-center gap-1 [&_a]:text-dc-text-link [&_a]:hover:underline">
        <div>
          {badge && <div className="mb-3 leading-none"><Badge variant="primary">{badge}</Badge></div>}
          <h2 className="text-[16px]/[1.25] font-semibold text-pretty text-dc-text-strong">{title}</h2>
        </div>
        {children && (
          <div className="flex flex-col gap-0.5 text-[14px]/[1.2857142857142858] text-pretty text-dc-text-subtle">
            {Children.map(children, (line) => <div>{line}</div>)}
          </div>
        )}
        {link && (link.href
          ? <a href={link.href} target="_blank" rel="noopener noreferrer" className="dc-focus-ring rounded-[4px] text-[14px]/[18px]" onClick={link.onClick}>{link.text}</a>
          : <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-[14px]/[18px] text-dc-text-link hover:underline" onClick={link.onClick}>{link.text}</button>)}
      </div>
      {actions && <div className="flex flex-col gap-2">{actions}</div>}
      <svg className={cn('absolute', caret, isVertical ? ALIGN_X[align] : ALIGN_Y[align])} width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden>
        <clipPath id={caretId}><path d={CARET_PATH} /></clipPath>
        <path className="fill-dc-background-surface-high" d={CARET_PATH} />
        {gradient && CARET_GRADIENTS[side][align] && <path className={CARET_GRADIENTS[side][align]} d={CARET_PATH} />}
        <path className="stroke-dc-border-subtle" clipPath={`url(#${caretId})`} d="M13.6572 9.13184C12.2604 10.761 9.73957 10.761 8.34277 9.13184L1.0869141 0.5Q0.0869141 -0.5 1.0869141 -0.5L20.9131 -0.5Q21.9131 -0.5 20.9131 0.5L13.6572 9.13184Z" />
      </svg>
    </div>
  );
}
