import type { CSSProperties } from 'react';
export type UserProfileColors = readonly [primary: string, secondary: string];
export interface UserProfileTheme {
    /** A profile with dark colors is dark in the light theme too, and the other way round. */
    readonly theme: 'light' | 'dark';
    readonly style: CSSProperties;
}
export declare function userProfileTheme([primary, secondary]: UserProfileColors): UserProfileTheme;
