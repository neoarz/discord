import { useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';

export interface CarouselProps extends Omit<ComponentProps<'section'>, 'children' | 'onSelect'> {
  /** The content of each slide. With only one, there are no arrows or dots. */
  slides: readonly ReactNode[];
  /** The slide that is shown, counted from 0. Change it yourself in `onSelect`. */
  selected?: number;
  /** The slide that is shown at first, counted from 0, when you do not set `selected`. */
  defaultSelected?: number;
  /** Where the arrows and dots are: `under` the slides, or `over` them in white. */
  controls?: 'under' | 'over';
  /** Called with the position of the new slide, counted from 0. */
  onSelect?: (index: number) => void;
}

// Sampled from the slide spring with Origami tension 40 and friction 7.
const SLIDE = { duration: 800, easing: 'linear(0,.03967 2.5%,.13622 5%,.26225 7.5%,.39796 10%,.52987 12.5%,.64957 15%,.75258 17.5%,.8372 20%,.90374 22.5%,.95371 25%,1.01303,1.03454,1.03526,1.02718,1.01737,1.00917,1.00359,1.00043,.99901,.99866,.99883,.99918,.99952,.99978,1)' };

export function Carousel({ slides, selected, defaultSelected = 0, controls = 'under', onSelect, className, ...props }: CarouselProps) {
  const [picked, setPicked] = useState(defaultSelected);
  const index = selected ?? picked;
  const current = index >= 0 && index < slides.length ? index : 0;
  if (selected === undefined && current !== picked) setPicked(current);
  const [view, setView] = useState({ current, previous: -1 });
  if (view.current !== current) setView({ current, previous: view.current });
  const hasPrevious = view.previous >= 0 && view.previous < slides.length;
  const animator = useRef<HTMLDivElement>(null);
  const request = useRef<{ index: number; direction: number }>(undefined);

  useLayoutEffect(() => {
    if (view.previous < 0) return;
    const [outgoing, incoming] = animator.current?.children ?? [];
    const direction = request.current?.index === current ? request.current.direction : Math.sign(current - view.previous);
    request.current = undefined;
    const finish = () => setView({ current, previous: -1 });
    if (!hasPrevious || !outgoing || !incoming || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }
    const leave = outgoing.animate({ translate: ['0', `${-direction * 100}%`] }, { ...SLIDE, fill: 'forwards' });
    const enter = incoming.animate({ translate: [`${direction * 100}%`, '0'] }, SLIDE);
    enter.onfinish = finish;
    return () => {
      leave.cancel();
      enter.cancel();
    };
  }, [current, view, hasPrevious]);

  const isOver = controls === 'over';
  const color = isOver ? 'text-white' : 'text-white dc-light:text-dc-primary-500';

  function select(index: number) {
    if (slides.length < 2) return;
    const next = (index + slides.length) % slides.length;
    request.current = { index: next, direction: Math.sign(index - current) };
    setPicked(next);
    onSelect?.(next);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') select(current - 1);
    else if (event.key === 'ArrowRight') select(current + 1);
    else return;
    event.preventDefault();
  }

  return (
    <section aria-roledescription="carousel" className={cn('relative min-w-0', className)} onKeyDown={handleKeyDown} {...props}>
      <div ref={animator} className="relative aspect-video overflow-hidden">
        {hasPrevious && <div key={view.previous} inert className="absolute inset-0">{slides[view.previous]}</div>}
        {slides.length > 0 && <div key={current} className="absolute inset-0">{slides[current]}</div>}
      </div>
      {slides.length > 1 && (
        <div data-discord-theme={isOver ? 'dark' : undefined} className={cn('pointer-events-none flex h-16 items-center justify-between', color, isOver && 'absolute inset-x-0 bottom-0')}>
          <Button size="md" icon="arrow-small-left" aria-label="Previous" className="pointer-events-auto mx-3" onClick={() => select(current - 1)} />
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button key={index} type="button" aria-label={`Slide ${index + 1}`} aria-current={index === current} className={cn('dc-focus-ring pointer-events-auto size-2 cursor-pointer rounded-[4px] bg-current', index !== current && 'opacity-60 hover:opacity-80')} onClick={() => select(index)} />
            ))}
          </div>
          <Button size="md" icon="arrow-small-right" aria-label="Next" className="pointer-events-auto mx-3" onClick={() => select(current + 1)} />
        </div>
      )}
    </section>
  );
}
