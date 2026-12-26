import { useSyncExternalStore, type ComponentProps, type ReactNode } from 'react';
import { cn } from '#utils';

export interface SpinnerProps extends ComponentProps<'span'> {
  /** The animation: two cubes for a page, three dots for a button, two turning dots, or a circle for a picture. `low-motion` is what people who want less motion see. */
  type?: 'wandering-cubes' | 'pulsing-ellipsis' | 'chasing-dots' | 'spinning-circle' | 'spinning-circle-simple' | 'low-motion';
}

const CUBE = 'absolute top-0 left-0 size-2.5 animate-[dc-spinner-cubes_1.8s_ease-in-out_infinite] bg-dc-brand-400';
const DOT = 'absolute size-3/5 animate-[dc-spinner-bounce_2s_ease-in-out_infinite] rounded-full bg-dc-background-brand';
const ELLIPSIS = 'mr-0.5 size-1.5 animate-[dc-spinner-ellipsis_1.4s_ease-in-out_infinite] rounded-[3px] bg-current opacity-30';
const LOW_MOTION_DOT = 'mr-0.5 size-1.5 animate-[dc-spinner-low-motion_1.4s_ease-in-out_infinite] rounded-[3px] bg-dc-interactive-text opacity-30';
const PATH = 'animate-[dc-spinner-dash_2s_ease-in-out_infinite] [stroke-dasharray:1,200]';

function Circle({ children }: { children?: ReactNode }) {
  return (
    <span className="relative inline-flex size-8 rotate-280">
      <svg className="size-full animate-[spin_2s_linear_infinite]" viewBox="25 25 50 50" fill="none" strokeWidth={6} strokeLinecap="round" strokeMiterlimit={10} aria-hidden>
        {children}
        <circle className={cn(PATH, 'stroke-dc-background-brand')} cx={50} cy={50} r={20} />
      </svg>
    </span>
  );
}

function LowMotion({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex size-8 items-center justify-center contain-paint', className)}>
      <span className={LOW_MOTION_DOT} />
      <span className={cn(LOW_MOTION_DOT, '[animation-delay:0.2s]')} />
      <span className={cn(LOW_MOTION_DOT, '[animation-delay:0.4s]')} />
    </span>
  );
}

const DRAWINGS: Readonly<Record<NonNullable<SpinnerProps['type']>, ReactNode>> = {
  'wandering-cubes': (
    <>
      <span className="relative inline-flex size-8 contain-paint motion-reduce:hidden">
        <span className={CUBE} />
        <span className={cn(CUBE, '[animation-delay:-0.9s]')} />
      </span>
      <LowMotion className="not-motion-reduce:hidden" />
    </>
  ),
  'chasing-dots': (
    <>
      <span className="relative inline-flex size-8 animate-[spin_2s_linear_infinite] items-center justify-center contain-paint motion-reduce:hidden">
        <span className={cn(DOT, 'top-0')} />
        <span className={cn(DOT, 'bottom-0 [animation-delay:-1s]')} />
      </span>
      <LowMotion className="not-motion-reduce:hidden" />
    </>
  ),
  'pulsing-ellipsis': (
    <span className="relative flex w-7 items-center justify-center contain-paint">
      <span className={ELLIPSIS} />
      <span className={cn(ELLIPSIS, '[animation-delay:0.2s]')} />
      <span className={cn(ELLIPSIS, '[animation-delay:0.4s]')} />
    </span>
  ),
  'spinning-circle': (
    <Circle>
      <circle className={cn(PATH, 'stroke-dc-text-brand [animation-delay:0.23s] dc-light:opacity-30')} cx={50} cy={50} r={20} />
      <circle className={cn(PATH, 'stroke-dc-text-brand opacity-60 [animation-delay:0.15s]')} cx={50} cy={50} r={20} />
    </Circle>
  ),
  'spinning-circle-simple': <Circle />,
  'low-motion': <LowMotion />,
};

function subscribeToFocus(update: () => void) {
  window.addEventListener('focus', update);
  window.addEventListener('blur', update);
  return () => {
    window.removeEventListener('focus', update);
    window.removeEventListener('blur', update);
  };
}

export function Spinner({ type = 'wandering-cubes', className, ...props }: SpinnerProps) {
  const focused = useSyncExternalStore(subscribeToFocus, () => document.hasFocus(), () => true);

  return (
    <span role="img" aria-label="Loading" className={cn('flex items-center justify-center text-dc-primary-100', !focused && '**:animate-none', className)} {...props}>
      {DRAWINGS[type]}
    </span>
  );
}
