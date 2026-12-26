import { type AppSelectProps } from '../app-select/index.js';
import { type Status } from '../avatar/index.js';
import { type ChannelType } from '../channel-icon/index.js';
export interface AppSelectSearchOption {
    /** Tells the options apart. Without it the `label` is used, so two people with the same name need it. */
    readonly value?: string;
    /** The name of the person, the role or the channel, without `@` or `#`. */
    readonly label: string;
    /** For a person: the URL of the picture. */
    readonly avatar?: string;
    /** For a person: the dot on the `avatar`. It is not drawn in the field with `multiple`. */
    readonly status?: Status;
    /** For a person: the username in gray after the name. The search finds it too. */
    readonly username?: string;
    /** For a role: any CSS color for its shield. */
    readonly roleColor?: string;
    /** For a role: the URL of its own icon, in place of the shield. */
    readonly roleIcon?: string;
    /** For a role: how many members have it, after the name. */
    readonly memberCount?: number;
    /** For a channel: the icon of its type. */
    readonly channelType?: ChannelType;
}
export interface AppSelectSearchProps extends Pick<AppSelectProps, 'value' | 'defaultValue' | 'multiple' | 'placeholder' | 'open' | 'loading' | 'error' | 'disabled' | 'onChange' | 'aria-labelledby' | 'className'> {
    /** The people, roles or channels. A menu can mix people and roles. */
    options: readonly AppSelectSearchOption[];
    /** Shows moving dots in place of the options, while you look for them. */
    optionsLoading?: boolean;
    /** Called with the text someone types. The menu already filters `options` by it, so you only need this to load others. */
    onSearch?: (query: string) => void;
}
export declare function AppSelectSearch({ options, value, defaultValue, multiple, placeholder, open, optionsLoading, loading, error, disabled, onChange, onSearch, 'aria-labelledby': labelId, className }: AppSelectSearchProps): import("react").JSX.Element;
