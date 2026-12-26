import { cloneElement, isValidElement, useId, type ReactElement, type ReactNode } from 'react';
import { cn } from '#utils';

export interface AppFieldProps {
  /** The name of the control, above it. */
  label: string;
  /** A text between the label and the control. */
  description?: string;
  /** What is wrong, after the label, which turns red. It hides the star of `required`. */
  error?: string;
  /** Draws a red star after the label. */
  required?: boolean;
  /** One control, such as a TextInput, a TextArea or an AppSelect. It is named by the label. */
  children: ReactNode;
  /** Classes for the outer box. */
  className?: string;
}

interface ControlProps {
  'aria-labelledby'?: string;
}

function isControl(node: ReactNode): node is ReactElement<ControlProps> {
  return isValidElement(node);
}

export function AppField({ label, description, error, required, children, className }: AppFieldProps) {
  const hasError = error !== undefined;
  const labelId = useId();
  return (
    // Discord adds the space only above a TextInput.
    <div data-discord-app-field className={cn("has-[input:is(:not([type]),[type='text'])]:pt-1", className)}>
      <div id={labelId} className={cn('text-[16px]/[20px] font-medium', hasError ? 'text-dc-text-feedback-critical' : 'text-dc-text-strong')}>
        {label}
        {hasError && <span className="text-[12px] italic"><span className="px-1">-</span>{error}</span>}
        {required && !hasError && <span className="pl-1 text-dc-text-feedback-critical" aria-hidden>*</span>}
      </div>
      {description && <p className="mt-2 text-[14px]/[20px] font-(--dc-weight-body) text-dc-text">{description}</p>}
      <div className="mt-2">{isControl(children) ? cloneElement(children, { 'aria-labelledby': labelId }) : children}</div>
    </div>
  );
}
