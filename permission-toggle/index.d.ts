export type PermissionToggleValue = 'deny' | 'passthrough' | 'allow';
export interface PermissionToggleProps {
    /** The name of the permission. It is only read by screen readers. */
    label?: string;
    /** The current choice, when you keep it yourself. Change it in `onChange`. */
    value?: PermissionToggleValue;
    /** The choice at first, when the toggle keeps it itself. */
    defaultValue?: PermissionToggleValue;
    /** Draws it faded and keeps the choice as it is. */
    disabled?: boolean;
    /** Called with the new choice. */
    onChange?: (value: PermissionToggleValue) => void;
    /** Classes for the box around the three buttons. */
    className?: string;
    /** The ID of the box around the three buttons. A SettingsRow sets it. */
    id?: string;
    /** The ID of a visible name, in place of `label`. A SettingsRow sets it. */
    'aria-labelledby'?: string;
    /** The ID of a visible description. A SettingsRow sets it. */
    'aria-describedby'?: string;
}
export declare function PermissionToggle({ label, value, defaultValue, disabled, onChange, className, ...props }: PermissionToggleProps): import("react").JSX.Element;
