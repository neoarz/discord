import { useState, type ComponentProps, type KeyboardEvent, type ReactNode } from 'react';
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

export function Carousel({ slides, selected, defaultSelected = 0, controls = 'under', onSelect, className, ...props }: CarouselProps) {
  const [picked, setPicked] = useState(defaultSelected);
  const current = selected ?? picked;
  const isOver = controls === 'over';
  const color = isOver ? 'text-white' : 'text-white dc-light:text-dc-primary-500';

  function select(index: number) {
    const next = (index + slides.length) % slides.length;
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
      <div className="aspect-video overflow-hidden">
        <div className="flex h-full transition-transform duration-300 ease-out" style={{ transform: `translateX(-${current * 100}%)` }}>
          {slides.map((slide, index) => <div key={index} inert={index !== current} className="w-full shrink-0">{slide}</div>)}
        </div>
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
