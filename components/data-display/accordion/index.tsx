import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';
import { Icon, type IconName } from '#components/icon';

export interface AccordionProps extends Omit<ComponentProps<'div'>, 'title' | 'onToggle'> {
  /** The line that is always shown. The whole row opens and closes the content. */
  title: ReactNode;
  /** A smaller line under the title. */
  description?: ReactNode;
  /** A small tile with an icon before the title. */
  icon?: IconName;
  /** A control at the end of the row, such as a [Switch](/components/switch). A click on it does not open the content. */
  trailing?: ReactNode;
  /** `filled` is a gray row with an arrow, `card` a box with a border and no arrow. */
  variant?: 'filled' | 'card';
  /** Whether the content is shown. Change it yourself in `onToggle`. */
  open?: boolean;
  /** Shows the content at first, when you do not set `open`. */
  defaultOpen?: boolean;
  /** Called with the new state when someone clicks the row. */
  onToggle?: (open: boolean) => void;
}

// Sample the card's stiff spring (210, 20) up to its first crossing, where Discord clamps it.
const CARD_MOTION = 'motion-safe:duration-[222ms] motion-safe:ease-[linear(0,.01204,.04464,.09292,.15265,.22015,.29231,.36652,.44065,.51299,.58222,.64735,.70768,.76278,.8124,.85648,.89511,.92847,.95684,.98056,1)]';
const FILLED_MOTION = 'motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.16,1,.3,1)]';

export function Accordion({ title, description, icon, trailing, variant = 'filled', open, defaultOpen = false, onToggle, className, children, ...props }: AccordionProps) {
  const [isOpened, setIsOpened] = useState(defaultOpen);
  const isOpen = open ?? isOpened;
  const id = useId();
  const isCard = variant === 'card';
  return (
    <div className={cn('min-w-0 rounded-[8px] font-dc', isCard && 'border border-dc-border-subtle bg-dc-background-surface-high', className)} {...props}>
      <div className={cn('relative flex justify-between rounded-[8px]', !isCard && isOpen && 'rounded-b-none', isCard ? 'items-start gap-4 p-4' : 'items-center gap-3 bg-dc-background-mod-subtle p-3')}>
        <button
          type="button"
          id={`${id}-title`}
          aria-expanded={isOpen}
          aria-controls={id}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left outline-none after:absolute after:inset-0 after:rounded-[8px] focus-visible:after:outline-4 focus-visible:after:outline-dc-focus-ring"
          onClick={() => {
            setIsOpened(!isOpen);
            onToggle?.(!isOpen);
          }}
        >
          {icon && <span className="flex size-9 items-center justify-center rounded-[4px] bg-dc-background-mod-subtle text-dc-interactive-text"><Icon name={icon} size={20} /></span>}
          <span className={cn('flex flex-col', isCard ? 'min-w-0 flex-1 gap-1' : 'gap-0.5')}>
            <span className={isCard ? 'text-[16px]/[20px] font-semibold text-dc-text-strong' : 'text-[14px]/[18px] font-medium text-dc-text'}>{title}</span>
            {description != null && description !== '' && <span className={isCard ? 'text-[14px]/[18px] font-medium text-dc-text' : 'text-[12px]/[16px] font-medium text-dc-text-subtle'}>{description}</span>}
          </span>
          {!isCard && (
            <span className={cn('ml-auto shrink-0 text-[16px]/[16px] text-dc-interactive-text motion-safe:transition-transform', FILLED_MOTION, isOpen && 'motion-safe:rotate-90')}>
              <Icon name="chevron-small-right" size={20} className="inline align-baseline" />
            </span>
          )}
        </button>
        {trailing && <span className="relative z-1 flex shrink-0 items-center">{trailing}</span>}
      </div>
      <div id={id} role="region" aria-labelledby={`${id}-title`} inert={!isOpen} className={cn('grid motion-safe:transition-[grid-template-rows]', isCard ? CARD_MOTION : FILLED_MOTION, isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="min-h-0 overflow-hidden">
          <div className={cn('text-[14px]/[18px] text-dc-text', isCard ? 'px-4 pb-4' : 'flex flex-col gap-3 rounded-b-[8px] bg-dc-background-mod-muted p-3')}>{children}</div>
        </div>
      </div>
    </div>
  );
}
