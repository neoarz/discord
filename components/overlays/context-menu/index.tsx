import { Children, createContext, Fragment, isValidElement, use, useEffect, useId, useState, type ComponentProps, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { cn, copyText, moveFocus } from '#utils';
import { AvatarStatus, type Status } from '#components/avatar';
import { Badge } from '#components/badge';
import { Checkbox } from '#components/checkbox';
import { Emoji } from '#components/emoji';
import { Icon, type IconName } from '#components/icon';
import { usePopoutClose } from '#components/popout';
import { Radio } from '#components/radio';
import { RoleCircle } from '#components/role-circle';
import { Spinner } from '#components/spinner';
import { Switch } from '#components/switch';
import { TextInput, type TextInputProps } from '#components/text-input';
import { ContextMenuSubmenu } from './context-menu-submenu';

const CloseContext = createContext<(() => void) | undefined>(undefined);

function EmptyMenuItem() {
  const [isLeft, setIsLeft] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setIsLeft((left) => !left), 700);
    return () => clearInterval(timer);
  }, []);

  return (
    <ContextMenuItem disabled className="text-center">
      {isLeft ? '\u266B \u2282(\uFF61\u25D5\u203F\u203F\u25D5\uFF61\u2282) \u266A' : '\u266B (\u3064\uFF61\u25D5\u203F\u203F\u25D5\uFF61)\u3064 \u266A'}
    </ContextMenuItem>
  );
}

// Fragments and empty groups do not count as rows between separators.
function menuRows(children: ReactNode): ReactNode[] {
  return Children.map(children, (child): ReactNode => {
    if (isValidElement<ContextMenuSectionsProps>(child) && child.type === ContextMenuSections && !child.props.sections.some((section) => section.some(Boolean))) return null;
    if (!isValidElement<{ children?: ReactNode }>(child)) return child;
    if (child.type === Fragment) return menuRows(child.props.children);
    if (child.type === ContextMenuGroup && !menuRows(child.props.children).length) return null;
    return child;
  }) ?? [];
}

export interface ContextMenuProps extends ComponentProps<'div'> {
  /** Called when the menu should close: after a click on an item, and by Escape. A menu in a [Popout](/components/popout) closes without it. */
  onClose?: () => void;
  /** Shows a spinner in place of the items. */
  loading?: boolean;
}

/** The items, and the fields in a row of its own. Those of an open submenu are not part of it. */
const FOCUS_TARGETS = ':is([role^="menuitem"], [data-discord-menu-row] :is(input, button):enabled):not(:scope [role="menu"] *)';
const MENU_CLASS = 'rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher shadow-dc-high';

export function ContextMenu({ onClose, loading, className, children, ...props }: ContextMenuProps) {
  const rows = menuRows(children);
  const closeParent = use(CloseContext);
  const closePopout = usePopoutClose();

  function close() {
    onClose?.();
    (closeParent ?? closePopout)?.();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    moveFocus(event, FOCUS_TARGETS);
    if (event.key === 'Escape') close();
    if ((event.key !== 'Enter' && event.key !== ' ') || !(event.target instanceof HTMLElement) || !event.target.role?.startsWith('menuitem')) return;
    event.preventDefault();
    if (event.target.ariaDisabled !== 'true') event.target.click();
  }

  if (loading) return <div role="menu" aria-busy className={cn(MENU_CLASS, 'flex w-fit min-w-[188px] justify-center p-4', className)} {...props}><Spinner /></div>;
  return (
    <div
      role="menu"
      onKeyDown={handleKeyDown}
      className={cn(MENU_CLASS, 'dc-scrollbar-thin max-h-[calc(100vh-32px)] w-fit max-w-[320px] min-w-[188px] overflow-x-hidden overflow-y-scroll py-2 ps-2 [scrollbar-gutter:stable]', className)}
      {...props}
    >
      <CloseContext value={close}>
        {rows.length === 0 ? <EmptyMenuItem /> : rows.map((row, index) => {
          const previous = rows[index - 1];
          if (isValidElement(row) && row.type === ContextMenuGroup && isValidElement(previous) && previous.type !== ContextMenuSeparator) {
            return <Fragment key={row.key}><ContextMenuSeparator />{row}</Fragment>;
          }
          return row;
        })}
      </CloseContext>
    </div>
  );
}

const CONTROLS = {
  checkbox: { role: 'menuitemcheckbox', Control: Checkbox },
  radio: { role: 'menuitemradio', Control: Radio },
  switch: { role: 'menuitemcheckbox', Control: Switch },
} as const;

const VARIANTS = {
  danger: 'text-dc-text-feedback-critical outline-none dc-hover:bg-dc-background-feedback-mod-critical',
  premium: '[&>svg]:text-dc-guild-boosting-pink dc-hover:[&>svg]:text-dc-interactive-text-active',
  'premium-gradient': 'text-dc-text-strong dc-hover:bg-[linear-gradient(270deg,var(--dc-premium-tier-2-pink-for-gradients),var(--dc-premium-tier-2-pink-for-gradients-2)_33.63%,var(--dc-premium-tier-2-purple-for-gradients))] dc-hover:text-white',
  success: 'text-dc-green-230 dc-hover:bg-dc-green-230 dc-hover:text-white active:bg-dc-green-360',
} as const;

export interface ContextMenuItemProps extends ComponentProps<'div'> {
  /** An icon after the text. */
  icon?: IconName;
  /** An icon before the text. */
  iconStart?: IconName;
  /** The URL of a round picture before the text. */
  avatar?: string;
  /** An emoji before the text, or the URL of a custom one. */
  emoji?: string;
  /** The URL of a square picture before the text. */
  image?: string;
  /** The colored dot of a status before the text. */
  status?: Status;
  /** The dot of a role before the text, in any CSS color. Several colors make a gradient. */
  roleColor?: string | readonly string[];
  /** A small line under the text. */
  subtext?: string;
  /** Anything after the text, such as a [KeyCombo](/components/key-combo). */
  hint?: ReactNode;
  /** A short word in a [Badge](/components/badge) after the text, such as `New`. */
  badge?: string;
  /** The color. `danger` is for an action that cannot be undone. `premium` only colors the icons pink, and `premium-gradient` only shows its color while you point at the item. */
  variant?: keyof typeof VARIANTS;
  /** Draws a control after the text. A checkbox and a switch change when you click them, a radio only through `checked`. */
  type?: keyof typeof CONTROLS;
  /** Whether the control is on. Update it in `onClick`. It needs `type`. */
  checked?: boolean;
  /** Whether the control starts on, when you do not use `checked`. */
  defaultChecked?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** The items of a second menu, which opens beside this item while you point at it. `true` draws only the arrow. */
  submenu?: ReactNode;
  /** Shows moving dots after the text, while the app does the work. */
  loading?: boolean;
  /** A text that a click on the item copies. */
  copies?: string;
  /** Leaves the menu open after a click. Items with a `type` always do. */
  keepOpen?: boolean;
  /** Fades the item. It cannot be clicked. */
  disabled?: boolean;
}

export function ContextMenuItem({
  icon, iconStart, avatar, emoji, image, status, roleColor, subtext, hint, badge, variant, type, checked, defaultChecked = false, hovered, submenu, loading, copies, keepOpen, disabled, className, onClick, children, ...props
}: ContextMenuItemProps) {
  const closeMenu = use(CloseContext);
  const [isToggled, setIsToggled] = useState(defaultChecked);
  const isChecked = checked ?? isToggled;
  const { role = 'menuitem', Control } = type ? CONTROLS[type] : {};
  const iconClass = cn('shrink-0', !variant && 'text-dc-interactive-text group-dc-hover/item:text-dc-interactive-text-active');

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    if (type !== 'radio') setIsToggled(!isChecked);
    if (copies !== undefined) void copyText(copies);
    onClick?.(event);
    // An item that only opens a submenu does nothing itself.
    if (!type && !keepOpen && (!submenu || onClick)) closeMenu?.();
  }

  const item = (
    <div
      role={role}
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      aria-checked={type && isChecked}
      aria-haspopup={submenu ? 'menu' : undefined}
      data-discord-hovered={hovered || undefined}
      className={cn(
        'group/item flex min-h-8 cursor-pointer items-center justify-between rounded-[4px] p-2 text-[14px]/[1.2857142857142858] font-medium',
        (!variant || variant === 'premium') && 'text-dc-text-strong -outline-offset-2 dc-hover:bg-dc-interactive-background-hover focus-visible:outline-2 focus-visible:outline-dc-border-focus',
        variant && VARIANTS[variant],
        type === 'switch' && 'gap-4',
        disabled && 'pointer-events-none opacity-50',
        className,
      )}
      onClick={disabled ? undefined : handleClick}
      {...props}
    >
      {iconStart && <Icon name={iconStart} size={20} className={cn('mr-2', iconClass)} />}
      {avatar && <img className="mr-2 size-[18px] shrink-0 rounded-full object-cover" src={avatar} alt="" />}
      {emoji && <Emoji value={emoji} className="mr-2 size-5 shrink-0" />}
      {image && <img className="mr-2 size-[18px] shrink-0 object-contain" src={image} alt="" />}
      {status && <span className="mr-2 flex size-5 shrink-0 items-center justify-center"><AvatarStatus status={status} size={10} /></span>}
      <RoleCircle color={roleColor} className="mr-3" />
      <span className="min-w-0 flex-1">
        <span className={cn('block', type !== 'switch' && 'truncate')}>{children}</span>
        {subtext && <span className="mt-0.5 block text-[12px]/[1.3333333333333333] font-normal text-dc-text-muted group-dc-hover/item:text-dc-text-subtle">{subtext}</span>}
      </span>
      {hint && <span className="ml-2 flex max-h-[18px] shrink-0 items-center text-dc-interactive-text">{hint}</span>}
      {badge && <Badge variant="primary" className="ml-2 shrink-0">{badge}</Badge>}
      {loading && <span className="ml-2 flex size-5 shrink-0 items-center justify-center"><Spinner type="pulsing-ellipsis" /></span>}
      {icon && <Icon name={icon} size={20} className={cn('ml-2', iconClass)} />}
      {Control && <span inert className={cn('shrink-0', type !== 'switch' && 'ml-2')}><Control checked={isChecked} readOnly disabled={disabled} className="has-disabled:opacity-100" /></span>}
      {submenu && <Icon name="chevron-small-right" size={20} className="ml-2 shrink-0 text-dc-text-muted group-dc-hover/item:text-dc-interactive-text-active" />}
    </div>
  );
  if (!submenu || submenu === true || disabled) return item;
  return <ContextMenuSubmenu trigger={item} open={hovered}>{submenu}</ContextMenuSubmenu>;
}

export interface ContextMenuControlProps extends ComponentProps<'div'> {
  /** A line above the control, such as `User Volume`. */
  label?: string;
  /** Fades the row. Set it on the control too. */
  disabled?: boolean;
}

/** A row that is not an item, such as a Slider with a `label`, or buttons side by side. A click in it leaves the menu open. */
export function ContextMenuControl({ label, disabled, className, children, ...props }: ContextMenuControlProps) {
  return (
    <div data-discord-menu-row className={cn('text-[14px]/[1.2857142857142858] font-medium text-dc-text-strong', disabled && 'opacity-50', className)} {...props}>
      {label && <div className="flex min-h-8 items-center truncate p-2">{label}</div>}
      {label ? <div className="relative -top-1 px-2">{children}</div> : children}
    </div>
  );
}

export interface ContextMenuInputProps extends Omit<TextInputProps, 'aria-label'> {
  /** A line above the field, and its accessible name. */
  label: string;
}

export function ContextMenuInput({ label, disabled, ...props }: ContextMenuInputProps) {
  const id = useId();
  return (
    <div data-discord-menu-row className={cn('flex flex-col gap-2 p-2', disabled && 'opacity-50')}>
      <span id={id} className="text-[14px]/[1.2857142857142858] font-medium text-dc-text-strong">{label}</span>
      <TextInput aria-labelledby={id} disabled={disabled} {...props} />
    </div>
  );
}

export interface ContextMenuGroupProps extends ComponentProps<'div'> {
  /** The gray heading above the items. */
  label: string;
}

export function ContextMenuGroup({ label, children, ...props }: ContextMenuGroupProps) {
  return (
    <div role="group" aria-label={label} {...props}>
      <div className="flex min-h-8 items-center p-2 text-[14px]/[20px] font-medium text-dc-text-muted">{label}</div>
      {children}
    </div>
  );
}

export function ContextMenuSeparator() {
  return <div role="separator" className="m-2 border-b border-dc-border-subtle" />;
}

export interface ContextMenuEntry extends Pick<ContextMenuItemProps, 'icon' | 'iconStart' | 'roleColor' | 'subtext' | 'badge' | 'variant' | 'type' | 'defaultChecked' | 'submenu' | 'keepOpen' | 'disabled'> {
  /** The text of the item. It has to be different from the others in its section. */
  readonly label: string;
}

export interface ContextMenuSectionsProps {
  /** One list of items per section, with a line between two sections. Entries that are `false` or `undefined` are left out, and so are empty sections. */
  sections: readonly (readonly (ContextMenuEntry | false | undefined)[])[];
  /** The `label` of the item to draw as if the pointer is over it, for screenshots. */
  hoveredItem?: string;
  /** Called with the `label` of the item that was clicked. */
  onSelect?: (label: string) => void;
}

export function ContextMenuSections({ sections, hoveredItem, onSelect }: ContextMenuSectionsProps) {
  const shown = sections.map((section) => section.filter((entry) => typeof entry === 'object')).filter((section) => section.length > 0);
  return shown.map((section, index) => (
    <Fragment key={section[0]?.label}>
      {index > 0 && <ContextMenuSeparator />}
      {section.map(({ label, ...item }) => <ContextMenuItem key={label} hovered={label === hoveredItem} keepOpen={Boolean(item.submenu)} onClick={() => onSelect?.(label)} {...item}>{label}</ContextMenuItem>)}
    </Fragment>
  ));
}
