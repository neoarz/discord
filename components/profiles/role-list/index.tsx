import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import type { RoleCircleProps } from '#components/role-circle';
import { RolePill } from '#components/role-pill';
import { Tooltip } from '#components/tooltip';

export interface RoleListRole {
  /** The text of the pill. Each role in the list needs a different one. */
  readonly name: string;
  /** Whether you may remove this role. Overrides the list's `editable` setting. */
  readonly canRemove?: boolean;
  /** The color of the dot, or the two or three colors of a gradient. Without one the dot is gray. */
  readonly color?: RoleCircleProps['color'];
  /** The URL of a small picture after the name. */
  readonly iconUrl?: string;
  /** An icon before the name, such as `link` for a role that comes from a connection. */
  readonly icon?: IconName;
}

export interface RoleListProps extends Omit<ComponentProps<'div'>, 'children'> {
  /** The roles, in the order to draw them. */
  roles: readonly RoleListRole[];
  /** How many lines to fill. The roles that do not fit are hidden behind a button such as "+3". */
  maxLines?: number;
  /** Shows all roles at the start, with an arrow that hides them again. Only matters with `maxLines`. */
  defaultOpen?: boolean;
  /** Draws a button that adds a role, and a cross on each role. */
  editable?: boolean;
  /** Show the Add role button independently of `editable`. */
  canAdd?: boolean;
  /** Called by the button that adds a role. */
  onAdd?: () => void;
  /** Called with the role whose cross was clicked. You take it out of `roles` yourself. */
  onRemove?: (role: RoleListRole) => void;
}

const BUTTON = 'dc-focus-ring flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-[8px] text-[12px]/[16px] text-dc-interactive-text transition-colors duration-50 ease-in hover:text-dc-interactive-text-hover hover:duration-150 hover:ease-out';
const PROFILE_BORDER = 'group-data-themed/profile:border-dc-user-profile-border';
const GAP = 4;
const NO_COLOR = '#c4c9ce';

interface Measured {
  readonly roles: readonly RoleListRole[];
  readonly maxLines: number;
  readonly editable?: boolean;
  readonly canAdd?: boolean;
  readonly count: number;
  /** What the buttons leave of the last line. The last role is cut there. */
  readonly room: number;
}

export function RoleList({ roles, maxLines, defaultOpen = false, editable, canAdd = editable, onAdd, onRemove, className, ...props }: RoleListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [measured, setMeasured] = useState<Measured>();
  // All pills are drawn until the current roles are measured.
  const fit = maxLines && measured?.roles === roles && measured.maxLines === maxLines && measured.editable === editable && measured.canAdd === canAdd ? measured : undefined;
  const shown = isOpen || !fit ? roles : roles.slice(0, fit.count);
  const hiddenCount = roles.length - shown.length;
  const canExpand = fit ? fit.count < roles.length : Boolean(maxLines) && roles.length > 1;
  const moreLabel = isOpen ? 'Collapse Roles' : 'View All Roles';

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || !maxLines) return;
    const lastLine = list.clientWidth - (canAdd ? 24 + GAP : 0);
    const lastLineWithMore = lastLine - (moreRef.current?.getBoundingClientRect().width ?? 0) - GAP;
    if (fit) {
      // The button now has its real number, which can be a little wider.
      if (fit.count < roles.length && fit.room !== lastLineWithMore) setMeasured({ ...fit, room: lastLineWithMore });
      return;
    }
    const widths = Array.from(list.querySelectorAll<HTMLElement>('[data-discord-role]'), (pill) => pill.getBoundingClientRect().width);
    const all = countFitting(widths, list.clientWidth, maxLines, lastLine);
    if (all === widths.length) setMeasured({ roles, maxLines, editable, canAdd, count: all, room: lastLine });
    else setMeasured({ roles, maxLines, editable, canAdd, count: countFitting(widths, list.clientWidth, maxLines, lastLineWithMore), room: lastLineWithMore });
  }, [roles, maxLines, editable, canAdd, fit]);

  useEffect(() => {
    const list = listRef.current;
    if (!list || !maxLines) return;
    let width = list.clientWidth;
    const observer = new ResizeObserver(() => {
      // Measuring changes the height, so only the width counts.
      if (list.clientWidth === width) return;
      width = list.clientWidth;
      setMeasured(undefined);
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [maxLines]);

  return (
    <div ref={listRef} role="list" aria-label="Roles" className={cn('mt-0.5 flex min-w-0 flex-wrap gap-1 font-dc', className)} {...props}>
      {shown.map((role, index) => (
        <RolePill key={role.name} role="listitem" data-discord-role="" className={PROFILE_BORDER} style={{ maxWidth: isOpen || index < shown.length - 1 ? undefined : fit?.room }} color={role.color ?? NO_COLOR} iconUrl={role.iconUrl} icon={role.icon} onRemove={(role.canRemove ?? editable) ? () => onRemove?.(role) : undefined}>{role.name}</RolePill>
      ))}
      {canExpand && (
        <Tooltip label={moreLabel}>
          <button ref={moreRef} type="button" aria-expanded={isOpen} aria-label={isOpen ? moreLabel : `View ${hiddenCount} more`} className={cn(BUTTON, PROFILE_BORDER, 'border border-dc-border-subtle px-1 hover:bg-dc-background-mod-subtle', !isOpen && 'pr-2 pl-1.5')} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <Icon name="chevron-small-left" size={16} /> : `+${hiddenCount || roles.length - 1}`}
          </button>
        </Tooltip>
      )}
      {canAdd && (
        <Tooltip label={roles.length ? 'Add role' : null}>
          <button type="button" aria-label="Add role" className={cn(BUTTON, 'gap-0.5', roles.length === 0 && 'pr-1')} onClick={onAdd}>
            <Icon name="plus-small" size={18} />
            {roles.length === 0 && 'Add role'}
          </button>
        </Tooltip>
      )}
    </div>
  );
}

function countFitting(widths: readonly number[], lineWidth: number, lines: number, lastLine: number): number {
  let count = 0;
  for (let line = 1; line <= lines; line++) {
    const room = line === lines ? lastLine : lineWidth;
    let used = 0;
    for (let width = widths[count]; width !== undefined && used + Math.min(width, room) <= room; width = widths[count]) {
      used += Math.min(width, room) + GAP;
      count++;
    }
  }
  return count;
}
