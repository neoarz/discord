import type { ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import { RoleCircle, type RoleCircleProps } from '#components/role-circle';

export interface RolePillProps extends Omit<ComponentProps<'div'>, 'color'>, Pick<RoleCircleProps, 'color'> {
  /** The URL of the picture of the role. It stands after the name, or before it when the pill is `tinted`. */
  iconUrl?: string;
  /** An icon between the dot and the name, such as `link` for a role that comes from a connection. */
  icon?: IconName;
  /** Draws a background in the color of the role in place of the border, as in the lists for moderators. */
  tinted?: boolean;
  /** Called by the cross after the name, shown only when this is set. In a `tinted` pill the cross covers the dot while you point at the pill. */
  onRemove?: () => void;
  /** The name of the role. When it is cut off, a tooltip shows all of it. */
  children: string;
}

const NO_COLOR = '#c4c9ce';

/** The cross over the dot of a tinted role: `#2c2d32` on a light color, else white. The browser reads the color, so it can be any CSS color. */
function crossColor(color: string): string {
  const channels = [44, 45, 50].map((dark) => `clamp(${dark}, (178.5 - 0.299 * r - 0.587 * g - 0.114 * b) * 999, 255)`);
  return `rgb(from ${color} ${channels.join(' ')})`;
}

export function RolePill({ color, iconUrl, icon, tinted, onRemove, className, style, children, ...props }: RolePillProps) {
  const [firstColor = NO_COLOR] = [color].flat();
  const dot = <RoleCircle color={color ?? NO_COLOR} />;
  const picture = iconUrl && <img className={cn('dc-picture shrink-0 object-contain before:rounded-full', tinted ? 'mr-1 size-4' : 'ml-1 size-3')} src={iconUrl} alt=" " />;
  return (
    <div
      className={cn('group/role flex max-w-full items-center rounded-[8px] border border-dc-border-subtle pr-2 pl-0.5 font-dc text-[12px]/[16px] text-dc-text', tinted ? 'h-[22px] rounded-[4px] border-0 pl-1 font-medium' : 'min-h-6', onRemove && !tinted && 'pr-0', className)}
      style={{ background: tinted ? `color-mix(in srgb, ${firstColor} 15.3%, transparent)` : undefined, ...style }}
      {...props}
    >
      {tinted && onRemove ? (
        <button type="button" aria-label={`Remove role ${children}`} className="group/remove relative shrink-0 cursor-pointer outline-none" onClick={onRemove}>
          {dot}
          <Icon name="x-small" size={10} className="absolute top-1/2 left-1/2 hidden -translate-1/2 group-hover/role:block group-focus-visible/remove:block" style={{ color: crossColor(firstColor) }} />
        </button>
      ) : dot}
      {icon && <Icon name={icon} size={12} className="mr-1 shrink-0 text-dc-icon" />}
      {tinted && picture}
      <Tooltip label={children} whenTruncated>
        <span className={cn('truncate', tinted && 'max-w-[200px]')}>{children}</span>
      </Tooltip>
      {!tinted && picture}
      {onRemove && !tinted && (
        <Tooltip label="Remove Role">
          <button type="button" aria-label={`Remove role ${children}`} className="dc-focus-ring -my-px -mr-px flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-dc-icon-subtle transition-colors duration-50 ease-in hover:text-dc-icon-strong hover:duration-150 hover:ease-out" onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onRemove();
          }}>
            <Icon name="x-small" size={12} />
          </button>
        </Tooltip>
      )}
    </div>
  );
}
