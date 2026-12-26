import { type ComponentProps } from 'react';
import { KeyCombo } from '../key-combo/index.js';
export interface KeybindRecorderProps extends Omit<ComponentProps<'div'>, 'onChange'> {
    /** The keys, joined with a plus, such as `ctrl+shift+m`. Change them yourself in `onChange`. */
    shortcut?: string;
    /** The keys at first, when you do not set `shortcut`. The reset button of `keycaps` goes back to them. */
    defaultShortcut?: string;
    /** `mac` draws the signs of a Mac for keys such as Cmd and Shift, `windows` writes their names. */
    platform?: ComponentProps<typeof KeyCombo>['platform'];
    /** Draws it while it waits for keys, for screenshots. */
    recording?: boolean;
    /** Draws the keys as keycaps, with two icon buttons to edit and reset them. */
    keycaps?: boolean;
    /** Dims it. It cannot record. */
    disabled?: boolean;
    /** Called after each key you press while it records, and by the reset button. Holding Ctrl alone already gives `ctrl`. */
    onChange?: (shortcut: string) => void;
}
export declare function KeybindRecorder({ shortcut, defaultShortcut, platform, recording, keycaps, disabled, onChange, className, ...props }: KeybindRecorderProps): import("react").JSX.Element;
