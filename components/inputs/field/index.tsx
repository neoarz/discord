import { cloneElement, isValidElement, useId, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

const LAYOUTS = {
  vertical: { box: '', labels: 'mb-2' },
  horizontal: { box: 'grid grid-cols-[auto_auto] gap-x-6', labels: '' },
} as const;

export interface FieldProps extends Omit<ComponentProps<'div'>, 'title'> {
  /** The name of the control, above it or on its left. */
  label?: string;
  /** A 16 pixel icon before the label. */
  icon?: IconName;
  /** Something small after the label, such as a [Badge](/components/badge). */
  badge?: ReactNode;
  /** Marks the control as required and draws a red star after the label. */
  required?: boolean;
  /** Smaller text under the label. */
  description?: ReactNode;
  /** Puts the control under the label, or on its right with `horizontal`. */
  layout?: keyof typeof LAYOUTS;
  /** Small text under the control. An `error` or `success` replaces it. */
  helperText?: ReactNode;
  /** Red text with an icon under the control. It wins over `success`. */
  error?: string;
  /** Green text with an icon under the control. */
  success?: string;
  /** Something at the end of the line under the control, such as a [TextInputCount](/components/text-input). */
  trailing?: ReactNode;
  /** Dims the texts and turns off the control. */
  disabled?: boolean;
  /** The control, such as a [TextInput](/components/text-input). Pass a single element, so that the field can name it, turn it red and turn it off. */
  children: ReactNode;
}

interface ControlProps {
  required?: boolean;
  'aria-required'?: boolean;
  'aria-errormessage'?: string;
  id?: string;
  disabled?: boolean;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: ComponentProps<'input'>['aria-invalid'];
}

function isControl(node: ReactNode): node is ReactElement<ControlProps> {
  return isValidElement(node);
}

/** A label with its control, in Discord's own windows. The one in an app's form is AppField. */
export function Field({ label, icon, badge, required, description, layout = 'vertical', helperText, error, success, trailing, disabled, className, children, ...props }: FieldProps) {
  const fieldId = useId();
  const { box, labels } = LAYOUTS[layout];
  const isHorizontal = layout === 'horizontal';
  const hasMessage = Boolean(error || success || helperText);
  const id = (isControl(children) && children.props.id) || fieldId;
  const messageId = error ? `${fieldId}-error` : `${fieldId}-message`;
  const describedBy = [
    isControl(children) && children.props['aria-describedby'],
    description && `${fieldId}-description`,
    hasMessage && messageId,
    trailing && `${fieldId}-trailing`,
  ].filter(Boolean).join(' ');
  const control = isControl(children)
    ? cloneElement(children, {
        id,
        ...(label && { 'aria-labelledby': `${fieldId}-label` }),
        ...(describedBy && { 'aria-describedby': describedBy }),
        ...(error && { 'aria-invalid': true, 'aria-errormessage': messageId }),
        ...(required && { required, 'aria-required': true }),
        ...(disabled && { disabled }),
      })
    : children;
  return (
    <div className={cn('min-w-0 font-dc', box, isHorizontal && !description && 'items-center', className)} {...props}>
      {(label || description) && (
        <div className={cn('flex min-w-0 flex-col gap-1', labels, disabled && 'opacity-50')}>
          {label && (
            <label id={`${fieldId}-label`} htmlFor={id} className="text-[16px]/[20px] font-medium text-dc-text-strong">
              {icon && <Icon name={icon} size={16} className="-mb-px inline-block box-content pr-1 align-baseline text-dc-interactive-icon" />}
              {label}
              {required && <span className="ml-1 inline-block font-normal text-dc-text-feedback-critical" aria-hidden>*</span>}
              {badge && <span className="ml-1">{badge}</span>}
            </label>
          )}
          {description && <div id={`${fieldId}-description`} className={cn('text-[14px]/[18px] text-dc-text-subtle', isHorizontal && 'max-w-[70ch]')}>{description}</div>}
        </div>
      )}
      <div className={cn('flex min-w-0 flex-col gap-1 [interpolate-size:allow-keywords]', isHorizontal && 'items-end')}>
        {control}
        {(hasMessage || trailing) && (
          <div className={cn('grid grid-cols-[1fr_auto] items-start gap-3', isHorizontal && 'w-full gap-0 pt-1 contain-inline-size', disabled && 'opacity-50')}>
            <div id={messageId} className="min-w-0"><FieldMessage helperText={helperText} error={error} success={success} /></div>
            {trailing && <div id={`${fieldId}-trailing`} className="*:mt-0">{trailing}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

function FieldMessage({ helperText, error, success }: Pick<FieldProps, 'helperText' | 'error' | 'success'>) {
  const text = error || success;
  if (!text) return helperText && <div className="text-[12px]/[16px] text-dc-text-subtle">{helperText}</div>;
  return (
    <div role={error ? 'alert' : undefined} className={cn('flex items-start gap-1 text-[12px]/[16px] motion-safe:animate-[dc-field-status_.3s_ease-in-out]', error ? 'text-dc-text-feedback-critical' : 'text-dc-text-feedback-positive')}>
      <Icon name={error ? 'circle-error' : 'circle-check'} size={16} className="shrink-0" />
      <span className="min-w-0">{text}</span>
    </div>
  );
}
