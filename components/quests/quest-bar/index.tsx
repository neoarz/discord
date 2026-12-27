import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { QuestProgress } from '#components/quest-progress';
import { QuestReward, QuestRewardBonus, QuestRewardGlow } from '#components/quest-reward';
import confettiImage from '#assets/quest-confetti.svg';

export { QuestBarLaunchCheck, QuestBarNotice, QuestBarPlatforms, QuestBarSteps, type QuestBarLaunchCheckProps, type QuestBarNoticeProps, type QuestBarPlatformsProps, type QuestBarStep, type QuestBarStepsProps } from './quest-bar-parts';

export type QuestBarAction = 'menu' | 'promoted' | 'game' | 'reward' | 'bonus';

export interface QuestBarProps {
  /** The name of the quest, without the word Quest. */
  name: string;
  /** The logo of the game over the picture, as text or a picture. */
  logo: ReactNode;
  /** The URL of the picture behind the bar, while `state` is `available`. */
  image: string;
  /** The URL of a picture of the reward, or `nitro` for the Nitro wheel. Without one, it draws orbs. */
  rewardImage?: string;
  /** How many times more Orbs you get, such as 1.2. Draws a pill after the description while `state` is `available`. */
  bonus?: number;
  /** You have Nitro. The pill for `bonus` then says "1.2x" in place of "Unlock 1.2x", and the bar glows. */
  nitro?: boolean;
  /** You get the bonus through Xbox Game Pass. The pill is blue and has no Nitro icon. */
  xboxGamePass?: boolean;
  /** What to do, shown once the bar is open. */
  description: string;
  /** How far you are. `accepted` draws your progress, and `completed` a button to claim the reward. */
  state?: 'available' | 'accepted' | 'completed';
  /** How much is done, from 0 to 100. Only used while `state` is `accepted`. */
  progress?: number;
  /** The game is adding progress right now. */
  progressing?: boolean;
  /** For a quest inside a game, whether the player has linked a Discord account. Leave it out for other quests. */
  connected?: boolean;
  /** Shows a spinner while you accept the quest or claim the reward. */
  loading?: boolean;
  /** The platform choice or console instructions. Sets the heading before progress starts. */
  step?: 'select-platform' | 'console';
  /** The last day to do it, such as "1/8/27". Shown once the quest is accepted. */
  availableUntil?: string;
  /** The last day to get the reward, shown while `state` is `completed`. */
  claimBy?: string;
  /** The text of the button, such as "Watch 30s". An accepted quest has no button without it, and a completed one always says "Claim Reward". */
  buttonLabel?: string;
  /** The URL of the first picture of a video to watch. Shown with a play button while an accepted quest is open. */
  videoPreview?: string;
  /** Draws the bar open, and keeps it open when the pointer leaves. */
  defaultExpanded?: boolean;
  /** More parts for an accepted quest while it is open: QuestBarPlatforms, QuestBarSteps or QuestBarNotice. */
  children?: ReactNode;
  /** Called by the button and by the video. */
  onClick?: () => void;
  /** Called by the button that goes back to the choice of a platform. It is there only when this is set, on an open accepted quest. */
  onBack?: () => void;
  /** Called by the three dots (`menu`), the word "Promoted", the logo (`game`), the picture of the reward and the pill for `bonus`. */
  onAction?: (action: QuestBarAction) => void;
  /** Classes for the bar. */
  className?: string;
}

const ACCEPTED_CLASS = 'border-t-2 border-dc-background-mod-subtle bg-dc-home-background bg-[linear-gradient(90deg,transparent,#cdd8ff1a)] px-3';

export function QuestBar({ defaultExpanded = false, className, ...props }: QuestBarProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [burst, setBurst] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const isExpanded = defaultExpanded || hovered || focused;
  const { name, state = 'available' } = props;
  return (
    <section
      aria-label={`${name} Quest`}
      className={cn('@container relative isolate overflow-hidden rounded-t-[8px] bg-dc-background-base-lower font-dc text-dc-text transition-shadow duration-125', isExpanded && state !== 'completed' && 'shadow-[0_-4px_10px_#0000001a,0_-2px_4px_#00000026]', className)}
      onMouseEnter={() => {
        if (state === 'completed') setBurst((count) => count + 1);
        else timer.current = setTimeout(() => setHovered(true), 75);
      }}
      onMouseLeave={() => {
        clearTimeout(timer.current);
        setHovered(false);
      }}
      onFocus={({ target }) => {
        if (target.matches(':focus-visible')) setFocused(true);
      }}
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setFocused(false);
      }}
    >
      {state === 'available' ? <QuestBarOffer expanded={isExpanded} {...props} /> : <QuestBarStarted expanded={isExpanded} {...props} />}
      {state === 'completed' && (
        <div key={burst} aria-hidden className="pointer-events-none absolute inset-0 z-4 overflow-hidden rounded-t-[8px] motion-reduce:hidden">
          <div className="absolute inset-0 motion-safe:animate-[dc-quest-bar-completion_2.3s_ease-in-out_both] rounded-t-[8px] bg-[linear-gradient(180deg,rgba(45,199,113,.05),rgba(45,199,113,.1))]" />
          <div className="absolute inset-0 motion-safe:animate-[dc-quest-bar-completion_2.3s_ease-in-out_both] rounded-t-[8px] border-y-2 border-l-2 border-dc-text-feedback-positive mask-[linear-gradient(115deg,rgba(0,0,0,.25),transparent_70%)]" />
          <canvas ref={showConfetti} className="absolute inset-0 size-full" />
        </div>
      )}
    </section>
  );
}

function showConfetti(canvas: HTMLCanvasElement | null) {
  const ring = canvas?.closest('section')?.querySelector('[role="progressbar"]');
  const context = canvas?.getContext('2d');
  if (!canvas || !ring || !context || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const sprite = new Image();
  let frame = 0;
  sprite.onload = () => {
    const bounds = canvas.getBoundingClientRect();
    const origin = ring.getBoundingClientRect();
    canvas.width = bounds.width;
    canvas.height = bounds.height;
    const particles = Array.from({ length: 100 }, () => ({
      x: origin.x - bounds.x + Math.random() * origin.width,
      y: origin.y - bounds.y + Math.random() * origin.height,
      vx: Math.random() * 40 - 20,
      vy: Math.random() * 40 - 20,
      size: 2 + Math.random(),
    }));
    const start = performance.now();
    const draw = (time: number) => {
      const ticks = (time - start) * 0.06;
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (ticks >= 20) return;
      const travel = (1 - (1 - 0.166) ** ticks) / 0.166;
      context.globalAlpha = Math.min(1, 2 - ticks * 0.1);
      for (const { x, y, vx, vy, size } of particles) context.drawImage(sprite, x + vx * travel, y + vy * travel, size, size);
      context.globalCompositeOperation = 'source-in';
      context.globalAlpha = 1;
      context.fillStyle = '#51bc9d';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = 'source-over';
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
  };
  sprite.src = confettiImage;
  return () => {
    sprite.onload = null;
    cancelAnimationFrame(frame);
  };
}

const LOGO = 'flex h-6 max-w-[92px] items-center truncate text-[16px]/[20px] font-bold text-white [&_:is(img,svg)]:h-6 [&_:is(img,svg)]:max-w-[92px] [&_:is(img,svg)]:object-contain';

function QuestBarOffer({ expanded, name, logo, image, rewardImage, bonus, nitro, xboxGamePass, description, buttonLabel = 'Accept Quest', loading, onClick, onAction }: QuestBarProps & { expanded: boolean }) {
  const firstButtonRef = useRef<HTMLButtonElement>(null);
  const wasFocused = useRef(false);

  // The button of the closed bar goes away when the bar opens.
  useLayoutEffect(() => {
    if (expanded && wasFocused.current) firstButtonRef.current?.focus();
    wasFocused.current = false;
  }, [expanded]);

  return (
    <>
      {!expanded && (
        <button type="button" onFocus={() => (wasFocused.current = true)} className="relative flex h-[70px] w-full cursor-pointer items-center px-2 pb-0.5 text-left dc-focus-ring">
          <QuestReward image={rewardImage} size={48} learnMore="text" className="mr-2 rounded-[6px]" />
          <span className="flex min-w-0 flex-1 flex-col items-start justify-between gap-1 @min-[270px]:flex-row @min-[270px]:items-center @min-[270px]:gap-2">
            <span className={LOGO}>{logo}</span>
            <span className="truncate text-[12px]/[16px] font-medium text-dc-text-overlay-light @max-[270px]:opacity-70 @min-[270px]:rounded-[24px] @min-[270px]:bg-[#00000054] @min-[270px]:px-3 @min-[270px]:py-[7px]">Get Reward!</span>
          </span>
        </button>
      )}
      <div className={expanded ? 'relative' : 'absolute inset-x-0 top-0 pointer-events-none'}>
        <div className={cn('absolute inset-0 -z-2', !expanded && 'brightness-80')}>
          <img className="size-full object-cover" src={image} alt="" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-dc-background-base-low" />
          {bonus && nitro && <QuestRewardGlow />}
        </div>
        {!expanded && (
          <div className="absolute inset-x-0 top-0 -z-1 h-1/2 overflow-hidden">
            <div className="absolute -inset-[50px] blur-[30px] brightness-60 saturate-110"><img className="size-full object-cover" src={image} alt="" /></div>
          </div>
        )}
        <div className={expanded ? undefined : 'invisible'}>
          <div className="absolute inset-x-2 top-2 h-8 rounded-[8px] backdrop-blur-[10px] backdrop-brightness-75" />
          {expanded && <button ref={firstButtonRef} type="button" aria-label={name} className={cn(LOGO, 'dc-focus-ring absolute top-3 left-4 cursor-pointer rounded-[4px] transition-opacity duration-125 hover:opacity-80')} onClick={() => onAction?.('game')}>{logo}</button>}
          <div className="absolute top-3.5 right-4 flex items-center">
            <button type="button" onClick={() => onAction?.('promoted')} className="flex cursor-pointer items-center gap-[3px] rounded-[4px] text-[12px]/[16px] text-dc-text-overlay-light dc-focus-ring transition-opacity duration-125 hover:opacity-80">
              Promoted
              <Icon name="circle-question" size={12} className="text-white" />
            </button>
            <span className="ml-1.5 h-3 w-px bg-dc-opacity-white-40" />
            <QuestBarMenuButton className="ml-[5px] size-5 text-white opacity-100 hover:opacity-80 focus:opacity-80" onClick={() => onAction?.('menu')} />
          </div>
          <div className="p-2">
            <QuestReward image={rewardImage} learnMore="text" className="mt-[78px] mb-1 [--dc-learn-more-leading:calc(16px*4/3)]" onClick={() => onAction?.('reward')} />
            <h3 className="mb-0.5 text-[16px]/[20px] font-medium text-dc-text-strong">{name} Quest</h3>
            <div className="mb-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
              <p className="text-[12px]/[16px]">{description}</p>
              {bonus && <QuestRewardBonus value={bonus} nitro={nitro} xboxGamePass={xboxGamePass} onClick={() => onAction?.('bonus')} />}
            </div>
            <Button variant="primary" size="sm" loading={loading} className="mt-2 w-full" onClick={onClick}>{buttonLabel}</Button>
          </div>
        </div>
      </div>
    </>
  );
}

function QuestBarStarted({ expanded, name, rewardImage, description, state, progress = 0, progressing, connected, loading, step, availableUntil, claimBy, buttonLabel, videoPreview, children, onClick, onBack, onAction }: QuestBarProps & { expanded: boolean }) {
  const isCompleted = state === 'completed';
  const isOpen = expanded && !isCompleted;
  const details = connected ? `Head back to ${name} and keep your quest going.` : description;
  const summary = videoPreview ? 'Watch to earn rewards!' : progressText(progress, progressing, connected);
  return (
    <div className={cn(ACCEPTED_CLASS, isCompleted && 'h-[148px] pt-3', !isCompleted && (isOpen ? 'pt-2.5 pb-3' : 'h-[70px] pt-3'))}>
      <div className={isOpen || isCompleted ? 'mb-3 flex h-[25px] items-start border-b border-dc-interactive-background-hover text-[10px]/[12px] font-medium' : 'sr-only'}>
        {availableUntil && <span className="flex-1 opacity-70">Available until {availableUntil}</span>}
        <QuestBarMenuButton className="ml-auto size-6 items-start justify-start text-dc-interactive-text" onClick={() => onAction?.('menu')} />
      </div>
      <div className="flex items-center gap-2">
        <QuestProgress strokeWidth={3} value={isCompleted ? 100 : progress}><QuestReward image={rewardImage} size="100%" /></QuestProgress>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px]/[18px] font-semibold text-dc-text-strong">{isCompleted ? 'Quest Completed!' : progressTitle(progress, step, connected)}</span>
          <span className="block text-[12px]/[16px] text-dc-text-subtle">{isCompleted ? claimBy && `Claim by ${claimBy}` : connected === false ? 'Connect your Discord Account' : isOpen ? details : summary}</span>
        </span>
      </div>
      {isOpen && videoPreview && (
        <button type="button" aria-label="Play" className="dc-focus-ring relative mt-3 block aspect-video w-full cursor-pointer overflow-hidden rounded-[8px] border border-[#4e50587a]" onClick={onClick}>
          <img className="size-full object-cover" src={videoPreview} alt="" />
          <span className="absolute top-1/2 left-1/2 flex size-11 -translate-1/2 items-center justify-center rounded-full bg-white/8 backdrop-blur-[5px]"><Icon name="play" size={22} className="text-white" /></span>
        </button>
      )}
      {isOpen && children}
      {(isCompleted || (isOpen && (buttonLabel || onBack))) && (
        <div className="mt-3 flex gap-2">
          {isOpen && onBack && <Button variant="secondary" size="sm" icon="chevron-small-left" aria-label="Back" onClick={onBack} />}
          {(isCompleted || buttonLabel) && <Button variant={!isCompleted && buttonLabel === 'View Eligible Games' ? 'secondary' : 'primary'} size="sm" loading={loading} className="min-w-0 flex-1" onClick={onClick}>{isCompleted ? 'Claim Reward' : buttonLabel}</Button>}
        </div>
      )}
    </div>
  );
}

function progressTitle(progress: number, step: QuestBarProps['step'], connected?: boolean): string {
  if (connected === false) return 'Get Connected!';
  if (connected && !progress) return "You're connected!";
  if (progress > 0) return `Quest ${Math.floor(progress)}% complete`;
  if (step === 'select-platform') return 'Select Platform';
  return step === 'console' ? 'Start Playing!' : 'Ready when you are...';
}

function progressText(progress: number, progressing?: boolean, connected?: boolean): string {
  if (progress <= 0) return 'No Quest progress yet';
  if (connected) return 'Keep your quest going!';
  if (!progressing) return 'Start Playing!';
  if (progress >= 75) return "You're so close!";
  return progress >= 45 && progress <= 55 ? "You're halfway there!" : 'Keep it up!';
}

function QuestBarMenuButton({ className, onClick }: { className?: string; onClick: () => void }) {
  return (
    <button type="button" aria-label="Actions" className={cn('flex shrink-0 cursor-pointer items-center justify-center rounded-[4px] opacity-90 dc-focus-ring transition-opacity duration-125 hover:opacity-100 focus:opacity-100 active:opacity-70!', className)} onClick={onClick}>
      <Icon name="more-horizontal" size={16} />
    </button>
  );
}

export interface QuestBarActivityProps {
  /** The URL of the picture of the game. */
  iconUrl: string;
  /** The name of the game for the profile button. */
  gameName?: string;
  /** Opens the game profile from its picture when you also set `gameName`. */
  onGameClick?: () => void;
  /** What you get, such as "700 Orbs". */
  reward: string;
  /** Draws the orb icon before the reward. */
  orbs?: boolean;
  /** What to do, under the reward. */
  description: string;
  /** The text of the main button. */
  buttonLabel?: string;
  /** Shows a spinner while you accept the quest. */
  loading?: boolean;
  /** The tooltip of a square button for the site of the game, such as "Get the Game". Without it there is no such button. */
  linkLabel?: string;
  /** Called by the button that `linkLabel` adds. */
  onLinkClick?: () => void;
  /** Called by the main button. */
  onClick?: () => void;
  /** Classes for the box. */
  className?: string;
}

export function QuestBarActivity({ iconUrl, gameName, onGameClick, reward, orbs, description, buttonLabel = 'Accept Quest', loading, linkLabel, onLinkClick, onClick, className }: QuestBarActivityProps) {
  const picture = <img className="size-[50px] rounded-[8px] object-cover" src={iconUrl} alt="" />;
  return (
    <section className={cn('overflow-hidden rounded-b-[8px] bg-dc-background-base-low p-3 font-dc only:rounded-[8px]', className)}>
      <div className="mb-2.5 grid grid-cols-[auto_1fr] gap-2">
        {gameName && onGameClick ? (
          <button type="button" aria-label={`${gameName}, view game profile`} className="dc-focus-ring cursor-pointer self-start rounded-[8px]" onClick={(event) => { event.stopPropagation(); onGameClick(); }}>{picture}</button>
        ) : picture}
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 className="text-[14px]/[18px] font-semibold text-dc-text-strong">
            Claim {orbs && <Icon name="orbs" size={14} className="mr-0.5 mb-[3px] inline-block align-middle" />}
            {reward}
          </h3>
          <p className="text-[12px]/[16px] font-medium text-dc-text-muted">{description}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {linkLabel && <Button variant="secondary" size="sm" icon="link-external-small" label={linkLabel} onClick={(event) => { event.stopPropagation(); onLinkClick?.(); }} onKeyPress={(event) => event.stopPropagation()} />}
        <Button variant="primary" size="sm" loading={loading} className="flex-1" onClick={(event) => { event.stopPropagation(); onClick?.(); }} onKeyPress={(event) => event.stopPropagation()}>{buttonLabel}</Button>
      </div>
    </section>
  );
}
