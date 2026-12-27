import { useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

export interface TabBarTab {
  /** Tabs do not need it. Only headers and separators do. */
  readonly type?: 'tab';
  /** What `onSelect` gets, and what `value` of the TabBar is compared with. Give every tab a different one. */
  readonly value: string;
  /** The text of the tab. */
  readonly label: string;
  /** A 20 pixel icon before the text. */
  readonly icon?: IconName;
  /** A number in round brackets after the text. Only drawn with `variant="rail"`. */
  readonly count?: number;
  /** Something small after the text: a [Badge](/components/badge), a [NumberBadge](/components/number-badge) or a short word. */
  readonly trailing?: ReactNode;
  /** `primary` fills the tab with blue, as Add Friend. `danger` makes it red, as Delete Server. */
  readonly variant?: 'primary' | 'danger';
  /** Dims the tab. It cannot be selected. */
  readonly disabled?: boolean;
  /** Makes this item a button that runs a command without changing the selected tab. */
  readonly onClick?: () => void;
}

export interface TabBarHeader {
  /** Makes this item a heading over the tabs below it. */
  readonly type: 'header';
  /** The text of the heading. */
  readonly label: string;
}

export interface TabBarSeparator {
  /** Makes this item a thin line between two groups of tabs. */
  readonly type: 'separator';
}

export interface TabBarProps extends Omit<ComponentProps<'div'>, 'color' | 'onSelect'> {
  /** The tabs, in the order they are drawn. Use headers and separators only in a vertical bar. */
  tabs: readonly (TabBarTab | TabBarHeader | TabBarSeparator)[];
  /** Puts the tabs in a row, or below each other as in a sidebar. */
  orientation?: 'horizontal' | 'vertical';
  /** Marks the selected tab with a line or with a filled box. `rail` is the newer look, with a thicker gray line under all tabs and a blue line that slides to the selected one. Only for a horizontal bar. */
  variant?: 'underline' | 'pill' | 'rail';
  /** The color of the selected tab with `variant="underline"`: gray, or the blue of Discord. */
  color?: 'grey' | 'brand';
  /** `sm` makes `pill` tabs at least 40 pixels wide and centers the label horizontally. */
  size?: 'sm' | 'md';
  /** The `value` of the selected tab. Change it yourself in `onSelect`. */
  value?: string;
  /** The `value` of the tab that is selected at first. Without it, that is the first tab that is not disabled. */
  defaultValue?: string;
  /** Called with the `value` of the tab someone clicks. */
  onSelect?: (value: string) => void;
}

const BARS = { vertical: 'flex-col', underline: 'border-b border-dc-border-subtle', pill: '', 'pill-sm': '', rail: 'relative z-1 -mx-2 -mt-2 flex-1 items-center gap-8 overflow-x-auto px-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden' } as const;

const RAIL_MOTION = 'duration-[598ms] ease-[linear(0,0.00508_1%,0.02111_2.1%,0.04883_3.3%,0.08833_4.6%,0.13142_5.8%,0.18324_7.1%,0.48034_13.9%,0.55807_15.8%,0.62269_17.5%,0.6919_19.5%,0.75326_21.5%,0.80671_23.5%,0.85247_25.5%,0.89618_27.8%,0.93123_30.1%,0.96072_32.6%,0.9833_35.2%,1.0001_38%,1.01135_41%,1.01793_44.4%,1.02007_48.4%,1.00268_74.6%,1)] motion-reduce:transition-none';

const UNDERLINE = 'after:absolute after:inset-x-0 after:top-full after:z-1 after:-mt-0.5 after:h-0.5 after:rounded-t-[2px]';

const TABS = {
  vertical: 'mb-1 overflow-hidden rounded-[8px] p-2 text-[16px]/[20px] font-medium',
  underline: 'not-first:ml-6 -mb-px pb-4 text-[14px]/[14px] font-semibold aria-disabled:cursor-not-allowed',
  rail: 'pb-4 text-[16px]/[20px] font-medium hover:text-dc-text-subtle active:text-dc-text-subtle aria-selected:cursor-pointer aria-selected:hover:text-dc-text-strong aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
  pill: 'mx-2 min-h-8 rounded-[8px] px-3 py-1 text-[16px]/[20px] font-medium aria-disabled:cursor-not-allowed',
  'pill-sm': 'mx-2 h-8 min-w-10 justify-center rounded-[8px] px-3 text-[16px]/[20px] font-medium aria-disabled:cursor-not-allowed',
} as const;

const KEYS = {
  horizontal: { previous: 'ArrowLeft', next: 'ArrowRight' },
  vertical: { previous: 'ArrowUp', next: 'ArrowDown' },
} as const;

export function TabBar({ tabs, orientation = 'horizontal', variant = 'underline', color = 'grey', size = 'md', value, defaultValue, onSelect, className, ...props }: TabBarProps) {
  const first = tabs.find(isEnabledTab);
  const [picked, setPicked] = useState(defaultValue ?? first?.value);
  const look = orientation === 'vertical' ? 'vertical' : variant === 'pill' && size === 'sm' ? 'pill-sm' : variant;
  const selected = value ?? (look === 'rail' && !tabs.some((tab) => isEnabledTab(tab) && tab.value === picked) ? first?.value : picked);
  if (value === undefined && selected !== picked) setPicked(selected);
  const railRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail?.parentElement) return;
    const place = () => {
      const tab = rail.parentElement?.querySelector<HTMLElement>('[aria-selected="true"]');
      rail.style.width = `${tab?.offsetWidth ?? 0}px`;
      rail.style.translate = `${tab?.offsetLeft ?? 0}px`;
    };
    place();
    // The font can arrive after the first drawing and change the width of the tabs.
    const observer = new ResizeObserver(place);
    for (const tab of rail.parentElement.querySelectorAll('[role="tab"]')) observer.observe(tab);
    return () => observer.disconnect();
  }, [selected, tabs, look]);

  // Without this, the Tab key would skip a bar where no tab is selected.
  const tabStop = tabs.filter(isTab).find((tab) => tab.value === selected) ?? first;

  // Only the rail skips disabled tabs and wraps at the ends.
  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    const rail = look === 'rail';
    const selector = rail ? '[role="tab"]:not([aria-disabled="true"])' : '[role="tab"]';
    const tabElements = [...event.currentTarget.querySelectorAll<HTMLElement>(selector)];
    const focused = tabElements.findIndex((element) => element === document.activeElement);
    if (focused < 0) return;
    const targets: Readonly<Record<string, HTMLElement | undefined>> = {
      [KEYS[orientation].previous]: tabElements[focused - 1] ?? (rail ? tabElements.at(-1) : undefined),
      [KEYS[orientation].next]: tabElements[focused + 1] ?? (rail ? tabElements[0] : undefined),
      Home: tabElements[0],
      End: tabElements.at(-1),
    };
    const target = targets[event.key];
    if (!target) return;
    event.preventDefault();
    target.focus();
  }

  const list = (
    <div role="tablist" aria-orientation={orientation} className={cn('flex min-w-0', BARS[look], look !== 'rail' && className)} onKeyDown={handleKeyDown} {...props}>
      {tabs.map((tab, index) => {
        if (tab.type === 'separator') return <div key={index} className="mx-2 my-2 h-px shrink-0 bg-dc-border-subtle" />;
        if (tab.type === 'header') return <div key={index} className="shrink-0 truncate p-2 text-[14px]/[18px] font-medium text-dc-text-muted">{tab.label}</div>;
        return (
          <TabBarButton
            key={tab.value}
            tab={tab}
            look={look}
            color={color}
            isSelected={!tab.onClick && tab.value === selected}
            isTabStop={tab.onClick ? !tab.disabled : tab === tabStop}
            onClick={() => {
              if (tab.disabled) return;
              if (tab.onClick) return tab.onClick();
              setPicked(tab.value);
              onSelect?.(tab.value);
            }}
          />
        );
      })}
      {look === 'rail' && <span ref={railRef} aria-hidden className={cn('absolute bottom-0 left-0 h-0.5 rounded-full bg-dc-tabs-indicator-default transition-[translate,width]', RAIL_MOTION)} />}
    </div>
  );
  if (look !== 'rail') return list;
  return (
    <div className={cn('relative flex min-w-0 items-center before:absolute before:inset-x-0 before:bottom-0 before:h-0.5 before:rounded-full before:bg-dc-border-subtle', className)}>
      {list}
    </div>
  );
}

function isTab(tab: TabBarProps['tabs'][number]): tab is TabBarTab {
  return tab.type !== 'header' && tab.type !== 'separator' && !tab.onClick;
}

function isEnabledTab(tab: TabBarProps['tabs'][number]): tab is TabBarTab {
  return isTab(tab) && !tab.disabled;
}

interface TabBarButtonProps {
  tab: TabBarTab;
  look: keyof typeof TABS;
  color: NonNullable<TabBarProps['color']>;
  isSelected: boolean;
  isTabStop: boolean;
  onClick: () => void;
}

function TabBarButton({ tab: { label, icon, count, trailing, variant, disabled, onClick: action }, look, color, isSelected, isTabStop, onClick }: TabBarButtonProps) {
  const content = (
    <>
      {icon && <Icon name={icon} size={20} className="shrink-0" />}
      <span className={cn(icon || (look === 'vertical' && !trailing) ? 'min-w-0 truncate' : 'shrink-0', look !== 'pill-sm' && 'grow')}>{label}</span>
      {look === 'rail' && count !== undefined && <span className="text-[14px]/[18px]">({count.toLocaleString('en-US')})</span>}
      {trailing && <span className={cn('flex items-center font-normal text-dc-text-muted', look !== 'vertical' && 'shrink-0')}>{trailing}</span>}
    </>
  );
  return (
    <button
      type="button"
      role={action ? undefined : 'tab'}
      aria-selected={action ? undefined : isSelected}
      tabIndex={isTabStop ? 0 : -1}
      aria-disabled={disabled}
      className={cn(
        'relative flex min-w-0 shrink-0 cursor-pointer items-center gap-2 text-left whitespace-nowrap text-dc-text-subtle hover:text-dc-text-strong active:text-dc-text-strong aria-disabled:cursor-default',
        look === 'rail' ? ['group/rail outline-none transition-colors', RAIL_MOTION] : 'dc-focus-ring transition-[background-color] duration-300',
        TABS[look],
        look === 'vertical' && 'gap-0 justify-between',
        look === 'vertical' && icon && 'gap-2',
        look !== 'underline' && look !== 'rail' && !disabled && 'hover:bg-dc-background-mod-subtle active:bg-dc-background-mod-strong',
        look === 'underline' && ['hover:after:content-[""]', UNDERLINE, color === 'brand' ? 'after:bg-dc-text-brand' : 'after:bg-dc-interactive-text-active', !isSelected && 'after:content-none'],
        isSelected && 'cursor-default text-dc-text-strong',
        isSelected && (look === 'underline' ? (color === 'brand' ? 'text-dc-text-brand' : 'text-dc-interactive-text-active hover:text-dc-interactive-text-active') : look !== 'rail' && 'bg-dc-background-mod-strong hover:bg-dc-background-mod-strong'),
        variant === 'primary' && disabled && 'bg-dc-control-primary-background',
        // An underlined blue tab is the only one that still lights up.
        disabled && look !== 'rail' && ['text-dc-text-muted', !(look === 'underline' && color === 'brand') && 'hover:text-dc-text-muted active:text-dc-text-muted'],
        variant === 'primary' && !disabled && (isSelected ? 'bg-dc-opacity-blurple-16 text-dc-text-brand hover:bg-dc-opacity-blurple-16 hover:text-dc-text-brand' : 'bg-dc-control-primary-background text-white hover:bg-dc-control-primary-background-hover hover:text-white active:bg-dc-control-primary-background-active active:text-white'),
        variant === 'danger' && !disabled && 'text-dc-text-feedback-critical hover:bg-dc-background-feedback-mod-critical hover:text-dc-text-feedback-critical active:bg-dc-background-feedback-mod-critical active:text-white',
        variant === 'danger' && !disabled && isSelected && 'bg-dc-background-feedback-mod-critical text-white hover:text-white',
      )}
      onClick={onClick}
    >
      {look === 'rail' ? (
        <span className="flex items-center justify-center gap-2 rounded-[4px] group-focus-visible/rail:outline-2 group-focus-visible/rail:outline-offset-2 group-focus-visible/rail:outline-dc-border-focus">{content}</span>
      ) : content}
    </button>
  );
}
