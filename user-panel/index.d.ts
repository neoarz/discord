import { type ComponentProps, type ReactNode } from 'react';
import { type Status, type User } from '../avatar/index.js';
import { type IconName } from '../icon/index.js';
import { type NameplateProps } from '../nameplate/index.js';
export interface UserPanelProps {
    /** You, with your picture, its decoration, your name and `nameStyle`. An effect that moves does so while you point at the panel. */
    user: User;
    /** The dot on the picture. */
    status?: Status;
    /** The line under the name: a text such as "Online", or an [Activity Line](/components/activity-line). */
    subtext?: ReactNode;
    /** Takes the place of `subtext` while you point at the panel, usually the username. Not drawn without a `subtext`. */
    hoverSubtext?: string;
    /** The [Nameplate](/components/nameplate) behind the panel. Its color also tints the buttons you point at. */
    nameplate?: Pick<NameplateProps, 'color' | 'image' | 'movingImage'>;
    /** Content on top of the panel in the same box, such as a [Quest Bar](/components/quest-bar). */
    above?: ReactNode;
    /** Draws the panel as if the pointer is over the name, with the `hoverSubtext`. */
    hovered?: boolean;
    /** Draws the green ring around your picture while you talk. */
    speaking?: boolean;
    /** Called by a click on your picture or name, which opens your account in Discord. */
    onOpenProfile?: () => void;
    /** The User Panel Buttons at the right. */
    children?: ReactNode;
    /** Classes for the panel. */
    className?: string;
}
export declare function UserPanel({ user, status, subtext, hoverSubtext, nameplate, above, hovered, speaking, onOpenProfile, children, className }: UserPanelProps): import("react").JSX.Element;
export interface UserPanelButtonProps extends ComponentProps<'button'> {
    /** The picture in the button. Use `microphone-deny` or `headphones-deny` when a moderator muted or deafened you. */
    icon: IconName;
    /** The tooltip. Say what a click does, such as "Unmute". Screen readers read it too, but a microphone is always "Mute" and headphones are "Deafen", with on or off after it. */
    label: string;
    /** Adds a narrow button with an arrow at the right, with this tooltip. */
    menuLabel?: string;
    /** Adds a small ring on the icon: red for `idle`, green for `speaking`. */
    pushToTalk?: 'idle' | 'speaking';
    /** A green tooltip that stays open in place of `label`, such as a reminder that you are muted. */
    notice?: string;
    /** The name of a new audio device, in a green tooltip that stays open over the arrow. Needs `menuLabel`, and is hidden while `open`. */
    switchedDevice?: string;
    /** Draws the button in red, as while you are muted or deafened. */
    muted?: boolean;
    /** Draws the button as while its menu is open, with the arrow pointing up. */
    open?: boolean;
    /** Draws the button as if the pointer is over it. The arrow stays as it is. */
    hovered?: boolean;
    /** Called by the arrow. Needs `menuLabel`. */
    onOptions?: () => void;
}
export declare function UserPanelButton({ icon, label, menuLabel, pushToTalk, notice, switchedDevice, muted, open, hovered, onOptions, disabled, className, ...props }: UserPanelButtonProps): import("react").JSX.Element;
