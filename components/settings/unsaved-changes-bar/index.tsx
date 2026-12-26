import type { ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Tooltip } from '#components/tooltip';

export interface UnsavedChangesBarProps {
  /** Shows moving dots in the save button, which then does nothing. */
  saving?: boolean;
  /** Draws the bar in red, as after an attempt to leave the page. */
  emphasized?: boolean;
  /** A message in place of the text, such as "Too many server tag updates. Please try again later." The bar keeps its color. */
  error?: string;
  /** Turns the save button off, for changes that cannot be saved yet. The reset button still works. */
  disabled?: boolean;
  /** Draws the reset button before the save button. */
  showReset?: boolean;
  /** Draws the save button. Without it, the changes can only be undone. */
  showSave?: boolean;
  /** The text of the save button. */
  saveLabel?: string;
  /** The color of the save button, such as `primary` for an offer to boost. */
  saveVariant?: 'success' | 'primary' | 'danger';
  /** A tooltip on the save button, such as the reason why it is `disabled`. */
  saveTooltip?: string;
  /** The text of the button that undoes the changes. */
  resetLabel?: string;
  /** Called by the reset button. */
  onReset?: () => void;
  /** Called by the save button. */
  onSave?: () => void;
  /** The text on the left. It is cut off when it does not fit in one line. */
  children?: ReactNode;
  /** Classes for the bar. */
  className?: string;
}

export function UnsavedChangesBar({ saving, emphasized, error, disabled, showReset = true, showSave = true, saveLabel = 'Save Changes', saveVariant = 'success', saveTooltip, resetLabel = 'Reset', onReset, onSave, children = 'Careful — you have unsaved changes!', className }: UnsavedChangesBarProps) {
  return (
    <div
      role="status"
      className={cn(
        'overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-highest py-2.5 pr-2.5 pl-4 font-dc shadow-[0_2px_10px_0_var(--dc-opacity-black-20)] transition-colors duration-200 dc-light:shadow-[0_2px_10px_0_var(--dc-opacity-black-8)]',
        emphasized && 'border-dc-border-feedback-critical bg-dc-notice-background-critical',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="min-w-0 truncate text-[16px]/[20px] font-medium text-white dc-light:text-dc-text">{error ?? children}</span>
        <span className="flex shrink-0 justify-end gap-2.5">
          {showReset && <Button variant="secondary" size="sm" className="border-0 bg-transparent px-0 text-dc-brand-360 dc-light:text-dc-text enabled:hover:bg-transparent enabled:hover:underline enabled:active:bg-transparent" onClick={onReset}>{resetLabel}</Button>}
          {showSave && (
            <Tooltip label={saveTooltip}>
              <span className="inline-flex"><Button variant={saveVariant} size="sm" loading={saving} disabled={disabled} onClick={onSave}>{saveLabel}</Button></span>
            </Tooltip>
          )}
        </span>
      </div>
    </div>
  );
}
