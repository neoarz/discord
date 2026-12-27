import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';

const SIZES = {
  16: { overlap: 3, more: 'text-[10px]/[12px] font-semibold' },
  20: { overlap: 4, more: 'text-[10px]/[12px] font-semibold' },
  24: { overlap: 5, more: 'text-[12px]/[16px] font-medium' },
} as const;

const ICON_PATH = 'M0 0.464C0 0.301585 0 0.220377 0.0316081 0.158343C0.0594114 0.103776 0.103776 0.0594114 0.158343 0.0316081C0.220377 0 0.301585 0 0.464 0H0.536C0.698415 0 0.779623 0 0.841657 0.0316081C0.896224 0.0594114 0.940589 0.103776 0.968392 0.158343C1 0.220377 1 0.301585 1 0.464V0.536C1 0.698415 1 0.779623 0.968392 0.841657C0.940589 0.896224 0.896224 0.940589 0.841657 0.968392C0.779623 1 0.698415 1 0.536 1H0.464C0.301585 1 0.220377 1 0.158343 0.968392C0.103776 0.940589 0.0594114 0.896224 0.0316081 0.841657C0 0.779623 0 0.698415 0 0.536V0.464Z';

function svgMask(content: string): string {
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1" preserveAspectRatio="none">${content}</svg>`)}") center / 100% 100%`;
}

const ICON_MASK = svgMask(`<path d="${ICON_PATH}"/>`);

function notchedMask(size: number, overlap: number): string {
  return svgMask(`<mask id="a"><path fill="#fff" d="${ICON_PATH}"/><path stroke="#000" stroke-width="${4 / size}" stroke-linejoin="round" transform="translate(${(size - overlap) / size})" d="${ICON_PATH}"/></mask><path mask="url(#a)" d="${ICON_PATH}"/>`);
}

export interface ServerPileServer {
  /** The name of the server, shown in a tooltip. Every server needs a different one. */
  readonly name: string;
  /** The URL of its picture. Without it, its initials are drawn. */
  readonly image?: string;
}

export interface ServerPileProps extends Omit<ComponentProps<'span'>, 'children' | 'onSelect'> {
  /** The servers, first to last. */
  servers: readonly ServerPileServer[];
  /** The most icons to draw, including the one with the number. */
  max?: number;
  /** The height of each icon in pixels. */
  size?: keyof typeof SIZES;
  /** Set it to `false` to leave out the number when there are more servers than `max`. */
  showCount?: boolean;
  /** Set it to `false` for icons without a tooltip. */
  showNames?: boolean;
  /** Makes the icons and the number buttons. Called with the server you click, or with nothing for the number. */
  onSelect?: (server?: ServerPileServer) => void;
  /** The tooltip of the number, such as the names of the other servers. */
  countLabel?: string;
}

export function ServerPile({ servers, max = 3, size = 24, showCount = true, showNames = true, onSelect, countLabel, className, ...props }: ServerPileProps) {
  const { overlap, more } = SIZES[size];
  const hasCount = showCount && servers.length > max;
  const shown = servers.slice(0, Math.max(0, hasCount ? max - 1 : max));
  const rest = servers.length - shown.length;
  const label = rest > 99 ? '>99' : `+${rest}`;
  return (
    <span className={cn('flex items-center font-dc', className)} {...props}>
      {shown.map((server, index) => {
        const { name, image } = server;
        const isLast = index === shown.length - 1 && !hasCount;
        return (
          <Tooltip key={name} label={showNames ? name : undefined}>
            <Part label={name} onClick={onSelect && (() => onSelect(server))} className="shrink-0" style={{ marginRight: isLast ? 0 : -overlap }}><ServerIcon name={name} src={image} size={size} style={{ mask: isLast ? ICON_MASK : notchedMask(size, overlap) }} /></Part>
          </Tooltip>
        );
      })}
      {hasCount && (
        <Tooltip label={countLabel}>
          <Part onClick={onSelect && (() => onSelect())} className={cn('flex shrink-0 items-center justify-center bg-dc-background-base-lowest text-dc-interactive-text', onSelect && 'hover:text-dc-interactive-text-hover', more)} style={{ width: label.length > 2 ? size + 8 : size, height: size, mask: ICON_MASK }}>{label}</Part>
        </Tooltip>
      )}
    </span>
  );
}

interface PartProps extends Pick<ComponentProps<'span'>, 'className' | 'style' | 'children'> {
  readonly label?: string;
  readonly onClick?: () => void;
}

function Part({ label, onClick, className, ...props }: PartProps) {
  if (!onClick) return <span className={className} {...props} />;
  return <button type="button" aria-label={label} className={cn('dc-focus-ring cursor-pointer', className)} onClick={onClick} {...props} />;
}
