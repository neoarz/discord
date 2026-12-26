import type { ComponentProps, ReactNode } from 'react';
export interface AppLoaderProps extends Omit<ComponentProps<'div'>, 'title'> {
    /** The name of an outage. It takes the place of "Did you know". */
    title?: string;
    /** Shows links to get help at the bottom. Discord does this after ten seconds. */
    showProblems?: boolean;
    /** The tip under "Did you know", or more about the outage when `title` is set. */
    children?: ReactNode;
}
/** Fills its parent. Set the size with `className`. */
export declare function AppLoader({ title, showProblems, className, children, ...props }: AppLoaderProps): import("react").JSX.Element;
export interface AppLoaderCrashProps extends ComponentProps<'div'> {
    /** Called by the button "Reload". */
    onReload?: () => void;
}
export declare function AppLoaderCrash({ onReload, className, ...props }: AppLoaderCrashProps): import("react").JSX.Element;
