import { type ComponentProps } from 'react';
export interface DatePickerCalendarProps extends Omit<ComponentProps<'div'>, 'onSelect' | 'defaultValue'> {
    /** The chosen day, written as `2026-12-25`. */
    value?: string;
    /** The first day that can be chosen, written as `2026-12-25`. Earlier days are dimmed. */
    min?: string;
    /** The last day that can be chosen, written as `2026-12-25`. Later days are dimmed. */
    max?: string;
    /** Called with the day someone clicks, written as `2026-12-25`. */
    onSelect?: (value: string) => void;
}
export declare function DatePickerCalendar({ value, min, max, onSelect, className, ...props }: DatePickerCalendarProps): import("react").JSX.Element;
export interface DatePickerProps extends Omit<DatePickerCalendarProps, 'onSelect' | 'onChange'> {
    /** The day that is chosen at first, written as `2026-12-25`. Without it and `value`, the box is empty. */
    defaultValue?: string;
    /** Dims the box. The calendar cannot be opened. */
    disabled?: boolean;
    /** Marks the date as required for screen readers. */
    required?: boolean;
    /** Draws the calendar open under the box, for screenshots. */
    open?: boolean;
    /** Called with the new day, written as `2026-12-25`. */
    onChange?: (value: string) => void;
}
export declare function DatePicker({ value, defaultValue, min, max, disabled, open, required, onChange, className, onBlur, onKeyDown, id, 'aria-labelledby': labelledBy, 'aria-label': label, 'aria-describedby': describedBy, 'aria-errormessage': errorId, 'aria-invalid': invalid, 'aria-required': ariaRequired, ...props }: DatePickerProps): import("react").JSX.Element;
