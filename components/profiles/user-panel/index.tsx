import { useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { cn } from '#utils';
import { Avatar, type Status, type User } from '#components/avatar';
import { DisplayName } from '#components/display-name';
import { Icon, type IconName } from '#components/icon';
import { Nameplate, NAMEPLATE_COLORS, type NameplateProps } from '#components/nameplate';
import { Tooltip } from '#components/tooltip';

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

const ROLL_CLASS = 'transition-[opacity,translate] duration-220 ease-[ease]';

export function UserPanel({ user, status = 'online', subtext, hoverSubtext, nameplate, above, hovered, speaking, onOpenProfile, children, className }: UserPanelProps) {
  const [hasPointer, setHasPointer] = useState(false);
  const isHovered = hovered || hasPointer;
  const [dark, light] = NAMEPLATE_COLORS[nameplate?.color ?? 'cobalt'];
  const nameplateColors: CSSProperties & Record<`--${string}`, string> = { '--dc-panel-dark': dark, '--dc-panel-light': light };
  return (
    <section className={cn('m-2 rounded-[8px] border border-dc-border-muted bg-dc-background-base-low font-dc', className)}>
      {above}
      <div
        data-discord-nameplate={nameplate && ''}
        className={cn('group/panel @container relative isolate flex h-14 items-center gap-2 rounded-[7px] py-2 pr-3 pl-[7px]', above && 'rounded-t-none')}
        style={nameplate && nameplateColors}
        onMouseEnter={() => setHasPointer(true)}
        onMouseLeave={() => setHasPointer(false)}
      >
        {nameplate && <Nameplate type="account" hovered={isHovered} {...nameplate} />}
        <button
          type="button"
          data-discord-hovered={hovered || undefined}
          aria-label="Manage profile and status"
          onClick={onOpenProfile}
          className="dc-focus-ring flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-[4px] px-1 py-[5px] text-left transition-[background-color] duration-200 dc-hover:bg-dc-background-mod-normal group-data-discord-nameplate/panel:dc-hover:bg-(--dc-panel-dark)/20 dc-light:group-data-discord-nameplate/panel:dc-hover:bg-(--dc-panel-light)/20"
        >
          <Avatar src={user.avatar} decoration={user.decoration} movingDecoration={isHovered ? user.movingDecoration : undefined} status={status} speaking={speaking} />
          <span className="min-w-0 flex-1 @max-[100px]:hidden">
            <span className={cn('-mt-px mb-0.5 block truncate text-[16px]/[18px] font-medium text-dc-text-strong', user.nameStyle && 'overflow-visible text-[16px]/[22px]')}>
              {user.nameStyle ? <DisplayName {...user.nameStyle} animated={isHovered}>{user.name}</DisplayName> : user.name}
            </span>
            {subtext && (
              <span className="relative block overflow-hidden text-[12px]/[13px] font-medium text-dc-text-subtle **:leading-[13px]">
                <span className={cn('block truncate', hoverSubtext && ROLL_CLASS, hoverSubtext && isHovered && '-translate-y-[107%] opacity-0')}>{subtext}</span>
                {hoverSubtext && <span className={cn('absolute inset-0 truncate', ROLL_CLASS, !isHovered && 'translate-y-[107%] opacity-0')}>{hoverSubtext}</span>}
              </span>
            )}
          </span>
        </button>
        <div className="flex shrink-0 gap-2">{children}</div>
      </div>
    </section>
  );
}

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

const BUTTON_CLASS = 'flex h-8 disabled:pointer-events-none disabled:opacity-40 cursor-pointer items-center justify-center text-dc-icon-subtle transition-[background-color] duration-200 dc-focus-ring dc-hover:text-dc-interactive-text-hover';
const NAMEPLATE_ICON_CLASS = 'group-data-discord-nameplate/panel:text-white/90 dc-light:group-data-discord-nameplate/panel:text-black/90';
const NAMEPLATE_HOVER_CLASS = 'group-data-discord-nameplate/panel:dc-hover:bg-(--dc-panel-dark)/20! group-data-discord-nameplate/panel:dc-hover:backdrop-blur-[4px] dc-light:group-data-discord-nameplate/panel:dc-hover:bg-(--dc-panel-light)/20!';
const PAIR_CLASS = 'group-dc-hover/pair:bg-dc-background-mod-muted group-dc-hover/pair:dc-hover:bg-dc-interactive-background-selected';
const MUTED_CLASS = 'bg-dc-opacity-red-12 text-dc-icon-voice-muted dc-hover:bg-dc-opacity-red-24 dc-hover:text-dc-icon-voice-muted group-data-discord-nameplate/panel:bg-black/22 group-data-discord-nameplate/panel:text-dc-icon-voice-muted dc-light:group-data-discord-nameplate/panel:text-dc-icon-voice-muted group-data-discord-nameplate/panel:backdrop-blur-[4px] group-data-discord-nameplate/panel:dc-hover:bg-black/33 dc-light:group-data-discord-nameplate/panel:bg-white/22 dc-light:group-data-discord-nameplate/panel:dc-hover:bg-white/33';

const NOTICE = 'max-w-[280px] border border-dc-border-subtle bg-dc-green-360 text-white shadow-dc-high [&>span]:truncate [&>svg>path]:fill-dc-green-360';

export function UserPanelButton({ icon, label, menuLabel, pushToTalk, notice, switchedDevice, muted, open, hovered, onOptions, disabled, className, ...props }: UserPanelButtonProps) {
  const audio = icon.startsWith('microphone') ? 'Mute' : icon.startsWith('headphones') ? 'Deafen' : undefined;
  const showDevice = !!switchedDevice && !open;
  const deviceLabel = icon.startsWith('headphones') ? 'Output switched to' : 'Input switched to';
  const look = muted ? MUTED_CLASS : [NAMEPLATE_HOVER_CLASS, menuLabel ? PAIR_CLASS : 'dc-hover:bg-dc-control-secondary-background-hover'];
  return (
    <span className="group/pair flex gap-px">
      <Tooltip label={notice || label} open={!!notice} compact={!!notice} className={notice ? NOTICE : undefined}>
        <button type="button" aria-label={audio ?? label} role={audio ? 'switch' : undefined} aria-checked={audio ? !!muted : undefined} aria-pressed={audio ? undefined : muted} data-discord-hovered={hovered || undefined} disabled={disabled} className={cn(BUTTON_CLASS, NAMEPLATE_ICON_CLASS, 'relative w-8 rounded-[8px]', menuLabel && 'rounded-r-none', look, open && 'bg-dc-background-mod-muted dc-hover:bg-dc-interactive-background-selected', className)} {...props}>
          <Icon name={icon} size={20} className={pushToTalk && 'mask-[radial-gradient(circle_at_75%_75%,transparent_4.5px,#000_5px)]'} />
          {pushToTalk && <span className={cn('absolute right-[7px] bottom-[7px] size-2 rounded-full border-2', pushToTalk === 'speaking' ? 'border-dc-status-positive' : 'border-dc-status-danger')} />}
        </button>
      </Tooltip>
      {menuLabel && (
        <Tooltip label={showDevice ? <>{deviceLabel} <strong className="font-semibold">{switchedDevice}</strong></> : menuLabel} open={showDevice} compact={showDevice} className={showDevice ? NOTICE : undefined}>
          <button type="button" aria-label={showDevice ? `${deviceLabel} ${switchedDevice}` : menuLabel} aria-expanded={open} disabled={disabled} className={cn(BUTTON_CLASS, 'w-4 rounded-r-[8px]', look, open && 'bg-dc-interactive-background-selected dc-hover:bg-dc-interactive-background-selected', open && !muted && 'text-dc-interactive-text-hover')} onClick={onOptions}>
            <Icon name={open ? 'chevron-small-up' : 'chevron-small-down'} size={16} />
          </button>
        </Tooltip>
      )}
    </span>
  );
}
