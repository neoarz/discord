import { cloneElement, isValidElement, useId, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { cn } from '#utils';
import { Badge } from '#components/badge';
import { Icon, type IconName } from '#components/icon';
import { Markdown } from '#components/markdown';
import { SelectOptionContent, selectValue, type SelectOption } from '#components/select';

const ICON_VARIANTS = {
  default: 'bg-dc-background-mod-muted text-dc-text',
  success: 'bg-dc-background-feedback-mod-positive text-dc-icon-feedback-positive',
  warning: 'bg-dc-background-feedback-mod-warning text-dc-icon-feedback-warning',
  severe: 'bg-dc-opacity-orange-12 text-dc-orange-345',
  danger: 'bg-dc-background-feedback-mod-critical text-dc-icon-feedback-critical',
  muted: 'bg-dc-background-mod-muted text-dc-icon-muted',
} as const;

const FIELD_LAYOUTS = {
  switch: 'flex justify-between gap-6',
  select: 'flex justify-between gap-6',
  field: 'flex flex-col gap-2',
} as const;

export interface SettingsRowProps {
  /** The layout of the row, chosen by the control in it. */
  type?: keyof typeof FIELD_LAYOUTS | 'button' | 'link';
  /** The name of the setting. It also names the control for screen readers. */
  label: string;
  /** A smaller text under the label. A string is Discord Markdown, so `[Learn more](https://discord.com)` is a link. */
  description?: ReactNode;
  /** A mark after the label: a word such as `New`, which becomes a blue badge, or an element. */
  badge?: ReactNode;
  /** Lights up the row for a moment, as after a jump from the search results. */
  flash?: boolean;
  /** Draws the row faded and turns off the control in it. Not for `button` and `link`. */
  disabled?: boolean;
  /** A small text under the control, or under the description of a `switch`. A string is Discord Markdown. Not for `button` and `link`. */
  helperText?: string;
  /** A small red text with an icon, in place of `helperText`. Not for `button` and `link`. */
  error?: string;
  /** An InlineNotice under the row, such as the reason why the setting is disabled. */
  notice?: ReactNode;
  /** An icon in a square tile on the left of a `button` or `link`, or a small icon before the label of the other types. */
  icon?: IconName;
  /** The color of the tile around `icon`. Only for `button` and `link`. */
  iconVariant?: keyof typeof ICON_VARIANTS;
  /** A text on the right, before the button or the arrow. Only for `button` and `link`. */
  value?: ReactNode;
  /** Draws it as if the pointer is over it. Only for `link`. */
  hovered?: boolean;
  /** Called when the row is clicked. Only for `link`. */
  onClick?: () => void;
  /** Removes the minimum height and the space above and below, as in server settings. Not for `button` and `link`. */
  flush?: boolean;
  /** The control. Except in a `button` or `link`, pass a single element, so that the row can name it and turn it off. */
  children?: ReactNode;
  /** Classes for the row. */
  className?: string;
}

export const SETTINGS_ROW_FLASH = "relative isolate before:pointer-events-none before:absolute before:-inset-x-3 before:-inset-y-2 before:-z-1 before:animate-[dc-settings-flash_2.25s_ease] before:rounded-[12px] motion-reduce:before:animate-[dc-settings-flash-reduced_2.25s]";

export function SettingsRow({ type = 'switch', flash, className, ...props }: SettingsRowProps) {
  const rowClass = cn(flash && SETTINGS_ROW_FLASH, className);
  if (type === 'button' || type === 'link') return <WideRow {...props} className={rowClass} type={type} />;
  return <FieldRow {...props} className={rowClass} type={type} />;
}

export function SettingsRowBadge({ children }: {
  /** A string becomes a blue badge. An element is drawn as it is. */
  children: ReactNode;
}) {
  return typeof children === 'string' ? <Badge variant="primary">{children}</Badge> : children;
}

export function SettingsRowText({ children }: {
  /** A string is drawn as Discord Markdown. An element is drawn as it is. */
  children: ReactNode;
}) {
  return typeof children === 'string' ? <span className="contents *:wrap-normal *:whitespace-normal [&_.dc-emoji]:size-[1.25em]"><Markdown>{children}</Markdown></span> : children;
}

export function SettingsRowTextButton({ className, ...props }: ComponentProps<'button'>) {
  return <button type="button" className={cn('cursor-pointer rounded-[4px] text-left text-dc-text-link dc-focus-ring hover:underline', className)} {...props} />;
}

interface ControlProps {
  id?: string;
  disabled?: boolean;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-errormessage'?: string;
  'aria-invalid'?: boolean;
  /** The ones of a Select, which decide how wide it is. */
  options?: readonly SelectOption[];
  multiple?: boolean;
  clearable?: boolean;
}

function isControl(node: ReactNode): node is ReactElement<ControlProps> {
  return isValidElement(node);
}

function FieldRow({ type, label, description, badge, disabled, helperText, error, notice, icon, flush, children, className }: SettingsRowProps & { type: keyof typeof FIELD_LAYOUTS }) {
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const helperId = helperText && !error ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [descriptionId, helperId].filter(Boolean).join(' ');
  const control = isControl(children)
    ? cloneElement(children, {
        id,
        'aria-labelledby': `${id}-label`,
        ...(describedBy && { 'aria-describedby': describedBy }),
        ...(errorId && { 'aria-invalid': true, 'aria-errormessage': errorId }),
        ...(disabled && { disabled }),
      })
    : children;
  return (
    <div className={cn('flex flex-col gap-3 font-dc', !flush && 'min-h-12 py-2', className)}>
      <div className={cn(FIELD_LAYOUTS[type], type !== 'field' && !description && 'items-center')}>
        <div className={cn('flex min-w-0 flex-col gap-1', disabled && 'opacity-50')}>
          <label id={`${id}-label`} htmlFor={id} className={cn('text-[16px]/[20px] font-medium text-dc-text-strong', type === 'switch' && (disabled ? 'cursor-not-allowed' : 'cursor-pointer'))}>
            {icon && <Icon name={icon} size={16} className="mr-1 -mb-px inline" />}
            {label}
            {badge && <span className="ml-1"><SettingsRowBadge>{badge}</SettingsRowBadge></span>}
          </label>
          {description && <div id={descriptionId} className={cn('text-[14px]/[18px] text-dc-text-subtle', type !== 'field' && 'max-w-[70ch]')}><SettingsRowText>{description}</SettingsRowText></div>}
          {type === 'switch' && <FieldMessage id={errorId ?? helperId} helperText={helperText} error={error} className="mt-1" />}
        </div>
        <div className={cn('min-w-0', type === 'switch' && 'shrink-0', type === 'select' && 'w-min shrink-0')}>
          {type === 'select' ? <div className="[contain:inline-size]">{control}</div> : control}
          {type === 'select' && <SelectWidth {...(isControl(children) && children.props)} />}
          {type !== 'switch' && <FieldMessage id={errorId ?? helperId} helperText={helperText} error={error} className={cn(type === 'select' ? 'mt-2' : 'mt-1', disabled && 'opacity-50')} />}
        </div>
      </div>
      {notice}
    </div>
  );
}

/** Nothing to see: it makes a select as wide as its longest option, and half as wide again when several can be selected. */
function SelectWidth({ options = [], multiple, clearable }: Pick<ControlProps, 'options' | 'multiple' | 'clearable'>) {
  // The space beside a text in the open list: its check mark or check box, and the scroll bar of a long list.
  const paddingRight = (multiple ? 40 : 36) + (options.length > 5 ? 16 : 0);
  return (
    <div aria-hidden className={cn('invisible h-0 overflow-hidden text-[16px]/[20px]', clearable ? 'mr-18' : 'mr-12')}>
      <div className={cn('w-max min-w-50', multiple && '[zoom:1.5]')}>
        {options.map((option) => <div key={selectValue(option)} className="flex" style={{ paddingRight }}><SelectOptionContent option={option} /></div>)}
      </div>
    </div>
  );
}

function FieldMessage({ id, helperText, error, className }: { id?: string; helperText?: string; error?: string; className?: string }) {
  if (error) {
    return (
      <p id={id} role="alert" className={cn('flex gap-1 text-[12px]/[16px] text-dc-text-feedback-critical', className)}>
        <Icon name="circle-error" size={16} className="shrink-0" />
        {error}
      </p>
    );
  }
  return helperText && <div id={id} className={cn('text-[12px]/[16px] text-dc-text-subtle', className)}><SettingsRowText>{helperText}</SettingsRowText></div>;
}

function WideRow({ type, label, description, badge, icon, iconVariant = 'default', value, hovered, notice, onClick, children, className }: SettingsRowProps & { type: 'button' | 'link' }) {
  const row = (
    <>
      {icon && <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-[8px]', ICON_VARIANTS[iconVariant])}><Icon name={icon} /></span>}
      <span className="flex grow flex-col justify-center gap-1">
        <span className="flex gap-2 text-[16px]/[20px] font-medium text-dc-text-strong">
          {label}
          {badge && <SettingsRowBadge>{badge}</SettingsRowBadge>}
        </span>
        {description && <span className="text-[14px]/[18px] text-dc-text-subtle"><SettingsRowText>{description}</SettingsRowText></span>}
      </span>
      {(value || children || type === 'link') && (
        <span className={cn('flex items-center justify-end', type === 'link' ? 'shrink-0 gap-3 whitespace-nowrap' : 'gap-4')}>
          {value && <span className="text-[16px]/[20px] font-medium text-dc-text">{value}</span>}
          {children}
          {type === 'link' && <Icon name="chevron-large-right" className="text-dc-interactive-icon" />}
        </span>
      )}
    </>
  );
  const rowClass = cn('-mx-3 flex min-h-12 gap-3 rounded-[16px] p-3 text-left font-dc transition-colors duration-150', className);
  return (
    <>
      {type === 'link' ? (
        <button
          type="button"
          data-discord-hovered={hovered || undefined}
          className={cn(rowClass, 'cursor-pointer dc-focus-ring hover:bg-dc-interactive-background-hover data-discord-hovered:bg-dc-interactive-background-hover')}
          onClick={onClick}
        >
          {row}
        </button>
      ) : (
        <div className={rowClass}>{row}</div>
      )}
      {notice}
    </>
  );
}
