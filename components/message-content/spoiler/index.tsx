import { useState, type MouseEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';

export interface SpoilerProps {
  /** `spoiler` covers it with a button. `sensitive` is for pictures that Discord's filter found. `obscured` is for ones it is not sure about: a cover without words or a button. */
  type?: 'spoiler' | 'sensitive' | 'obscured';
  /** It is one of several pictures in a message. A `sensitive` one then only shows the icon, without the words. */
  grouped?: boolean;
  /** Starts without the cover. */
  defaultRevealed?: boolean;
  /** Draws the cover as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called when the cover goes away, and when it comes back. */
  onRevealedChange?: (revealed: boolean) => void;
  /** Classes for the box. Match its round corners to what is inside. */
  className?: string;
  /** A picture, an embed or a file. */
  children: ReactNode;
}

/** Covers a picture, an embed or a file until it is clicked. For a word inside a text, write `||word||` in Markdown. */
export function Spoiler({ type = 'spoiler', grouped, defaultRevealed = false, hovered, onRevealedChange, className, children }: SpoilerProps) {
  const [isRevealed, setIsRevealed] = useState(defaultRevealed);
  const isSensitive = type !== 'spoiler';

  function setRevealed(event: MouseEvent, revealed: boolean) {
    event.preventDefault();
    event.stopPropagation();
    setIsRevealed(revealed);
    onRevealedChange?.(revealed);
  }

  return (
    <div
      aria-label={isSensitive && !isRevealed ? type === 'sensitive' ? 'Content Warning: This may contain sensitive content' : 'May contain sensitive content' : undefined}
      aria-expanded={isSensitive ? isRevealed : undefined}
      role={isSensitive ? isRevealed ? 'presentation' : 'button' : undefined}
      tabIndex={isSensitive && !isRevealed ? 0 : undefined}
      data-discord-hovered={hovered || undefined}
      className={cn(
        'group/spoiler relative w-fit max-w-full min-w-0 rounded-[8px]',
        !isRevealed && 'overflow-hidden bg-dc-spoiler-hidden-background shadow-[.5px_.5px_1px_1px_#00000014]',
        !isRevealed && !isSensitive && 'dc-hover:bg-dc-spoiler-hidden-background-hover [&_article]:border-dc-spoiler-hidden-background [&_article]:bg-dc-spoiler-hidden-background dc-hover:[&_article]:border-dc-spoiler-hidden-background-hover dc-hover:[&_article]:bg-dc-spoiler-hidden-background-hover',
        !isRevealed && '[&_article]:border-l-0',
        isSensitive && !grouped && 'flex min-h-[212px] min-w-[146px] items-center justify-center',
        className,
      )}
    >
      <div
        inert={!isRevealed}
        className={cn('max-w-full min-w-0 transition-[filter] duration-100', !isRevealed && (isSensitive ? 'blur-[500px] brightness-0' : 'blur-[44px]'))}
      >
        {children}
      </div>
      {isSensitive ? (
        <>
          {!isRevealed && type === 'sensitive' && (
            <span className="absolute top-1/2 left-1/2 z-1 flex w-full -translate-1/2 flex-col items-center px-3 py-2 text-center select-none">
              <Icon name="image-warning" size={32} className="text-white" />
              {!grouped && <span className="mt-1 text-[14px]/[18px] text-white">May contain sensitive content</span>}
            </span>
          )}
          {type === 'sensitive' && (
            <span className="absolute right-1 bottom-1 z-1">
              <Button variant="overlay-secondary" size="sm" icon={isRevealed ? 'eye' : 'eye-slash'} label="Reveal sensitive content" aria-pressed={isRevealed} onClick={(event) => setRevealed(event, !isRevealed)} />
            </span>
          )}
        </>
      ) : (
        !isRevealed && (
          <button type="button" aria-label="Spoiler" aria-expanded={false} className="dc-focus-ring absolute inset-0 z-1 flex cursor-pointer items-center justify-center rounded-[8px]" onClick={(event) => setRevealed(event, true)}>
            <span className="rounded-[20px] bg-black/60 px-3 py-2 text-[15px]/[15px] font-semibold tracking-[.5px] text-[#e3e3e6] uppercase group-dc-hover/spoiler:bg-black/88 group-dc-hover/spoiler:text-white group-has-[article]/spoiler:ml-1">Spoiler</span>
          </button>
        )
      )}
    </div>
  );
}
