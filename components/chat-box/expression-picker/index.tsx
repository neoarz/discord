import { useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';
import { ServerIcon } from '#components/server-icon';
import { Tooltip } from '#components/tooltip';

export { pickerCellId, pickerGridTarget, pickerSectionInView, PICKER_PULSE } from './expression-picker-grid';
export { ExpressionPickerNitroBar, type ExpressionPickerNitroBarProps } from './expression-picker-nitro-bar';

const TABS = [
  { name: 'gif', label: 'GIFs' },
  { name: 'sticker', label: 'Stickers' },
  { name: 'emoji', label: 'Emoji' },
] as const;

export type ExpressionPickerTab = (typeof TABS)[number]['name'];

export interface ExpressionPickerProps extends Omit<ComponentProps<'section'>, 'onSelect'> {
  /** The tab that is open. It does not choose the content, so change `children` with it. */
  tab: ExpressionPickerTab;
  /** The tabs this chat allows. With just emoji, the window is 396 pixels tall without a tab row. */
  tabs?: readonly ExpressionPickerTab[];
  /** Called with `gif`, `sticker` or `emoji` when you click a tab. */
  onSelect?: (tab: ExpressionPickerTab) => void;
}

/** Put an EmojiPicker, GifPicker or StickerPicker in it, for the selected tab. */
export function ExpressionPicker({ tab, tabs, className, onSelect, children, ...props }: ExpressionPickerProps) {
  const onlyEmoji = tabs?.length === 1 && tabs[0] === 'emoji';
  return (
    <section
      aria-label="Expression Picker"
      className={cn('grid h-[486px] w-[498px] grid-rows-[30px_minmax(0,1fr)] gap-3 overflow-hidden rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high pt-4 font-dc text-dc-text shadow-dc-high', onlyEmoji && 'h-[396px] grid-rows-[minmax(0,1fr)]', className)}
      {...props}
    >
      {!onlyEmoji && (
        <div role="tablist" aria-label="Expression Picker Categories" className="flex gap-2 px-4">
          {TABS.filter(({ name }) => !tabs || tabs.includes(name)).map(({ name, label }) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={tab === name}
              className="dc-focus-ring cursor-pointer rounded-[8px] px-3 py-2 text-[14px]/[14px] font-semibold transition-colors duration-100 not-aria-selected:hover:bg-dc-control-secondary-background-hover not-aria-selected:active:bg-dc-control-secondary-background-active hover:text-dc-interactive-text-hover aria-selected:bg-dc-background-mod-normal aria-selected:text-dc-text-strong aria-selected:hover:bg-dc-background-mod-strong"
              onClick={() => onSelect?.(name)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div role={onlyEmoji ? undefined : 'tabpanel'} className="relative min-h-0">{children}</div>
    </section>
  );
}

export interface ExpressionPickerServer {
  /** The name of the server. Its initials are drawn when there is no picture. */
  readonly name: string;
  /** The URL of the picture of the server. */
  readonly iconUrl?: string;
}

export function ExpressionPickerRail({ className, shortcut, ...props }: ComponentProps<'nav'> & {
  /** A button over the bottom of a long rail. It hides when the item at `index` comes into view. */
  shortcut?: {
    /** The section to jump to, counted from zero. */
    index: number;
    /** The icon of the shortcut. */
    icon: IconName;
    /** Its name for screen readers. */
    label: string;
    /** Scrolls the grid to the section. */
    onClick: () => void;
  };
}) {
  const rail = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const nav = (
    <nav
      aria-label="Categories"
      ref={rail}
      className={cn('w-12 overflow-y-auto bg-dc-background-base-lower p-2 pb-0 [scrollbar-width:none]', shortcut ? 'relative h-full' : className)}
      onScroll={({ currentTarget }) => {
        const target = shortcut && currentTarget.children[shortcut.index];
        if (target) setHidden(target.getBoundingClientRect().top <= currentTarget.getBoundingClientRect().bottom - 48);
      }}
      {...props}
    />
  );
  if (!shortcut) return nav;
  return (
    <div className={cn('relative min-h-0 overflow-hidden', className)}>
      {nav}
      <button
        type="button"
        aria-label={shortcut.label}
        inert={hidden}
        className={cn('dc-focus-ring absolute bottom-0 left-0 flex size-12 cursor-pointer items-center justify-center border-t border-dc-border-normal bg-dc-background-base-lower text-dc-interactive-text hover:text-dc-interactive-text-hover motion-safe:transition-[opacity,translate] motion-safe:duration-100', hidden && 'translate-y-12 opacity-0')}
        onClick={() => {
          shortcut.onClick();
          const list = rail.current;
          const target = list?.children[shortcut.index];
          if (list && target) list.scrollTop += target.getBoundingClientRect().top - list.getBoundingClientRect().top;
        }}
      >
        <Icon name={shortcut.icon} size={24} />
      </button>
    </div>
  );
}

export interface ExpressionPickerRailItemProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The tooltip and accessible name, usually the name of the section. */
  label: string;
  /** An icon, for a section that is not a server, such as `clock`. */
  icon?: IconName;
  /** The server whose picture is drawn, for a section of a server. */
  server?: ExpressionPickerServer;
  /** The URL of the sticker that stands for a pack. */
  image?: string;
  /** Draws the long bar at the left edge, for the section in view. */
  selected?: boolean;
  /** Adds a small lock in the corner, for a section that needs Nitro. */
  locked?: boolean;
}

export function ExpressionPickerRailItem({ label, icon, server, image, selected, locked, className, ...props }: ExpressionPickerRailItemProps) {
  const button = (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      className={cn(
        'group/rail dc-focus-ring relative mb-2 flex size-8 cursor-pointer items-center justify-center rounded-[4px] text-dc-interactive-text transition-colors duration-100',
        !server && 'hover:bg-dc-interactive-background-hover hover:text-dc-interactive-text-hover aria-pressed:bg-dc-background-base-low aria-pressed:text-dc-interactive-text-active',
        className,
      )}
      {...props}
    >
      <span aria-hidden className={cn('absolute -left-2 h-0 w-1 rounded-r-[4px] bg-dc-interactive-text-active transition-[height] duration-150 group-hover/rail:h-2.5', selected && 'h-6 group-hover/rail:h-6')} />
      {icon && <Icon name={icon} size={24} />}
      {server && <ServerIcon name={server.name} src={server.iconUrl} size={32} className={cn('rounded-[10px]', !server.iconUrl && 'bg-dc-background-base-low')} style={{ fontSize: 12 }} />}
      {image && <img className="size-8 object-contain" src={image} alt="" />}
      {locked && (
        <span className="absolute -right-px -bottom-px flex size-4 items-center justify-center rounded-full border border-dc-background-base-lowest bg-dc-background-base-low text-dc-icon-strong">
          <Icon name="lock" size={10} />
        </span>
      )}
    </button>
  );
  return icon ? button : <Tooltip label={label} side="right">{button}</Tooltip>;
}

export function ExpressionPickerRailSeparator() {
  return <hr className="my-3 border-dc-border-subtle" />;
}

export interface ExpressionPickerHeadingProps extends Omit<ComponentProps<'button'>, 'children'> {
  /** The name of the section. */
  children: string;
  /** A small icon before the name, for a section that is not a server. */
  icon?: IconName;
  /** The server whose small picture is drawn before the name. */
  server?: ExpressionPickerServer;
  /** The URL of the sticker that stands for a pack, before the name. */
  image?: string;
  /** Turns the arrow to the side. Hide the content of the section yourself. */
  collapsed?: boolean;
}

export function ExpressionPickerHeading({ children, icon, server, image, collapsed = false, className, ...props }: ExpressionPickerHeadingProps) {
  return (
    <div className={cn('sticky top-0 z-1 flex h-8 items-center bg-dc-background-surface-high pr-1 pl-2', className)}>
      <button type="button" aria-expanded={!collapsed} className="dc-focus-ring flex min-w-0 cursor-pointer items-center rounded-[4px] text-[14px]/[18px] font-semibold text-dc-text transition-colors duration-125 hover:text-dc-interactive-text-active" {...props}>
        {icon && <Icon name={icon} size={16} className="shrink-0" />}
        {server && <ServerIcon name={server.name} src={server.iconUrl} size={16} className={cn('rounded-[5px]', !server.iconUrl && 'bg-dc-background-base-low')} style={{ fontSize: 12 }} />}
        {image && <img className="size-3 object-contain" src={image} alt="" />}
        <span className="mx-1 truncate">{children}</span>
        <Icon name="chevron-small-down" size={16} className={cn('shrink-0 transition-transform duration-100', collapsed && '-rotate-90')} />
      </button>
    </div>
  );
}

export const EXPRESSION_PICKER_LOCKED_CLASS =
  'bg-[linear-gradient(90deg,var(--dc-expressive-gradient-nitro-pink-start),var(--dc-expressive-gradient-nitro-pink-end))] dc-light:bg-[linear-gradient(90deg,color-mix(in_srgb,var(--dc-expressive-gradient-nitro-pink-start)_40%,transparent),color-mix(in_srgb,var(--dc-expressive-gradient-nitro-pink-end)_40%,transparent))]';

export function ExpressionPickerLockedDivider({ className }: {
  /** Classes for the outside. */
  className?: string;
}) {
  return (
    <div className={cn('relative pt-4', className)}>
      <div className="h-3" />
      <div className="h-px bg-dc-border-normal" />
      <div className={cn('h-3', EXPRESSION_PICKER_LOCKED_CLASS)} />
      <span className="absolute bottom-[-1.5px] left-1/2 z-2 flex size-7 -translate-x-1/2 items-center justify-center rounded-full border border-dc-border-normal bg-dc-background-surface-highest text-white dc-light:text-black">
        <Icon name="lock" size={16} />
      </span>
    </div>
  );
}

const TAGS = {
  popular: {
    label: 'Popular',
    className: 'bg-[linear-gradient(268.26deg,#bf5151,#db803f_102.45%)]',
    viewBox: '0 0 10 13',
    path: 'M9.61937 11.2516C8.68397 13.0881 6.3896 13.4808 6.29087 13.4971C6.27753 13.4999 6.26158 13.4999 6.24824 13.4999C6.23229 13.4999 6.21624 13.4971 6.20029 13.4945C6.18966 13.4945 6.17893 13.4917 6.1683 13.4863C6.14964 13.4836 6.13099 13.4755 6.11504 13.462C6.1017 13.4538 6.08836 13.4458 6.07773 13.4348C6.0671 13.4294 6.05646 13.4213 6.04844 13.4105C6.04573 13.4077 6.04312 13.4051 6.04312 13.4023C6.01383 13.3644 5.99518 13.3211 5.98716 13.2777C5.98445 13.275 5.98445 13.275 5.98445 13.2723C5.98174 13.2588 5.98174 13.2452 5.98174 13.2318C5.98174 13.2156 5.98445 13.1992 5.98706 13.183C5.98706 13.1722 5.99238 13.1587 5.99508 13.1451C5.99779 13.1397 5.99779 13.137 5.99779 13.1343C6.00581 13.1207 6.01113 13.1072 6.01915 13.0964C6.02717 13.0828 6.0351 13.0693 6.04583 13.0585C6.05115 13.0476 6.06178 13.0367 6.07251 13.0287C6.07512 13.0259 6.07782 13.0233 6.08053 13.0205C7.89795 11.3737 7.47691 9.83251 7.45825 9.76737C7.45023 9.74841 7.44762 9.72679 7.44491 9.70783C7.35966 8.34806 6.30962 6.83119 5.64875 6.0052C5.52347 7.28914 4.74265 9.22038 4.54545 9.68897C4.4948 9.8109 4.36421 9.87584 4.24165 9.84872C4.11377 9.81895 4.02842 9.70243 4.03383 9.57245C4.04978 9.14723 3.71137 8.58111 3.41287 8.1775C3.27967 8.51881 3.0238 9.047 2.53876 9.88401C2.32292 10.2578 2.19765 10.6398 2.16835 11.0135C2.06444 12.3597 2.91719 12.8554 3.13033 12.9556C3.15962 12.9692 3.17566 12.9746 3.17827 12.9746C3.21829 12.9908 3.25289 13.0125 3.27957 13.045C3.29021 13.0532 3.29823 13.064 3.30625 13.0748C3.31959 13.0991 3.33293 13.1235 3.33825 13.1479C3.3542 13.1885 3.3569 13.2319 3.34888 13.2752C3.34617 13.2914 3.34086 13.3077 3.33554 13.3239C3.30625 13.4052 3.24226 13.4648 3.16503 13.4864C3.15169 13.4918 3.13835 13.4946 3.12511 13.4972C3.11177 13.5 3.09843 13.5 3.08509 13.5C3.0558 13.5 3.02381 13.4946 2.99452 13.4838H2.9892C1.58211 12.9285 0.657446 12.0861 0.244445 10.981C-0.389754 9.28801 0.369719 7.46245 0.724085 6.75543C0.902618 6.4033 1.13181 6.04576 1.44625 5.62859C3.18113 3.32894 3.65545 0.747591 3.66077 0.723194C3.67672 0.622978 3.74873 0.541727 3.84462 0.511957C3.93789 0.482187 4.04181 0.509206 4.11382 0.579651C5.59815 2.12356 6.75737 3.3587 7.55417 4.2526C8.25768 5.04086 8.82526 5.8751 9.24101 6.7392C10.1043 8.52942 10.2322 10.0462 9.61934 11.2517L9.61937 11.2516Z',
  },
  new: {
    label: 'Newly Added',
    className: 'bg-[linear-gradient(268.26deg,#097d8d,#60a654_102.45%)]',
    viewBox: '0 0 14 13',
    path: 'M9.30705 8.36284L13.5731 6.46363C13.5889 6.45487 13.6022 6.44203 13.6114 6.42644C13.6206 6.41086 13.6255 6.39309 13.6255 6.375C13.6255 6.35691 13.6206 6.33914 13.6114 6.32356C13.6022 6.30797 13.5889 6.29513 13.5731 6.28637L9.30705 4.38716C9.29358 4.38716 9.28066 4.38183 9.27114 4.37233C9.26162 4.36283 9.25627 4.34995 9.25627 4.33652L7.3518 0.0569762C7.30102 -0.0189921 7.19944 -0.0189921 7.17405 0.0569762L5.26958 4.33652C5.24419 4.36184 5.24419 4.38716 5.2188 4.38716L0.927401 6.28637C0.911525 6.29513 0.898291 6.30797 0.889077 6.32356C0.879862 6.33914 0.875 6.35691 0.875 6.375C0.875 6.39309 0.879862 6.41086 0.889077 6.42644C0.898291 6.44203 0.911525 6.45487 0.927401 6.46363L5.2188 8.36284C5.24419 8.36284 5.24419 8.38816 5.26958 8.41348L7.17405 12.693C7.19944 12.769 7.30102 12.769 7.3518 12.693L9.25627 8.41348C9.25627 8.40005 9.26162 8.38717 9.27114 8.37767C9.28066 8.36817 9.29358 8.36284 9.30705 8.36284Z',
  },
} as const;

export function ExpressionPickerNewBadge({ alignRight }: {
  /** Puts the badge on the right when the row starts with older emoji. */
  alignRight: boolean;
}) {
  return (
    <span className={cn('absolute -bottom-4 z-1 flex h-4 w-[50px] items-center justify-center rounded-b-[4px] bg-[#2d7d46] text-[12px]/[16px] font-semibold text-white uppercase group-hover/new:bg-[#2d7d46]/50', alignRight && 'right-0')}>
      <svg className="mr-0.5 size-3" viewBox={TAGS.new.viewBox} fill="currentColor" aria-hidden><path d={TAGS.new.path} /></svg>
      New
    </span>
  );
}

export interface ExpressionPickerInspectorProps {
  /** The picture at the start, at most 28 pixels wide and tall. */
  children: ReactNode;
  /** The name in bold, such as `:capybara:`. */
  title: string;
  /** Where it comes from. It is written below the title as `from Game Night`. */
  source?: string;
  /** The server whose picture is drawn at the end. Not drawn with a `tag`. */
  server?: ExpressionPickerServer;
  /** The URL of the sticker that stands for a pack, at the end. Not drawn with a `tag`. */
  image?: string;
  /** Puts a star before the title. */
  favorite?: boolean;
  /** A colored label at the end: `popular` is orange, `new` is green and says Newly Added. */
  tag?: keyof typeof TAGS;
}

export function ExpressionPickerInspector({ children, title, source, server, image, favorite, tag }: ExpressionPickerInspectorProps) {
  return (
    <div className="flex h-12 w-full shrink-0 items-center overflow-hidden border-t border-dc-border-normal bg-dc-background-base-lower px-4">
      <span className="flex size-7 shrink-0 items-center justify-center">{children}</span>
      <span className="ml-2 min-w-0 flex-1">
        <span className="block truncate text-[16px]/[20px] font-semibold">
          {favorite && <Icon name="star" size={15} className="mr-[3px] -mb-px inline" />}
          {title}
        </span>
        {source && <span className="block truncate text-[12px]/[16px] text-dc-interactive-text">from <strong className="font-semibold">{source}</strong></span>}
      </span>
      {tag && (
        <span className={cn('ml-2 flex items-center gap-1.5 rounded-[4px] px-2 py-1 text-[14px]/[18px] font-semibold text-white uppercase', TAGS[tag].className)}>
          <svg className="size-3.5" viewBox={TAGS[tag].viewBox} fill="currentColor" aria-hidden><path d={TAGS[tag].path} /></svg>
          {TAGS[tag].label}
        </span>
      )}
      {!tag && server && <ServerIcon name={server.name} src={server.iconUrl} size={32} className={cn('ml-2 rounded-[10px]', !server.iconUrl && 'bg-dc-background-base-low')} style={{ fontSize: 12 }} />}
      {!tag && image && <img className="ml-2 size-8 shrink-0 object-contain" src={image} alt="" />}
    </div>
  );
}
