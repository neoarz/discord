import { Children, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '#utils';
import { Badge } from '#components/badge';
import { Button } from '#components/button';
import { Icon, type IconName } from '#components/icon';
import { EXPRESSIVE_GRADIENTS } from '#components/popover';

const SIZES = {
  sm: 'max-h-[min(720px,100%)] max-w-[400px]',
  md: 'max-h-[min(800px,100%)] max-w-[480px]',
  lg: 'max-h-full max-w-[680px]',
  xl: 'max-h-full max-w-[960px]',
  xxl: 'max-h-full max-w-[1280px] @min-[1080px]/modal:w-[80vw]',
} as const;

export interface ModalProps {
  /** The large line at the top. Screen readers use it as the name of the window. */
  title: string;
  /** A quieter line under the title. */
  subtitle?: ReactNode;
  /** An icon before `subtitle`. It needs `subtitle`. */
  subtitleIcon?: IconName;
  /** The URL of a small round picture before the title, for the app that opened a form. It makes the title larger. */
  iconUrl?: string;
  /** A short word in a [Badge](/components/badge), such as `New`. */
  badge?: string;
  /** `top` gives the badge a line of its own: under the title, or above it when there is an `image`. `end` puts it after the title. */
  badgePosition?: 'top' | 'end';
  /** Draws the close button. Set it to `false` for a choice someone has to make. A [ModalLayer](/components/modal-layer) still calls its `onClose` for Escape and a click outside. */
  dismissable?: boolean;
  /** Drawn above the title, 120 pixels wide: usually a [ProgressBar](/components/progress-bar) for a form with several steps. */
  progress?: ReactNode;
  /** The URL of a picture above the title, up to 352 pixels wide for GIF, WebP, PNG and APNG, or 288 for other formats. */
  image?: string;
  /** Centers the header and adds more space at the sides. With an `image` it is on, unless you set it to `false`. */
  centered?: boolean;
  /** Adds a color fade behind the header. Use true for the default purple. */
  gradient?: boolean | keyof typeof EXPRESSIVE_GRADIENTS;
  /** How wide it can get: 400, 480, 680, 960 or 1280 pixels. A simple prompt starts at 400, a form at 480. */
  size?: keyof typeof SIZES;
  /** Drawn between the header and the content: usually an [InlineNotice](/components/inline-notice). */
  notice?: ReactNode;
  /** Stays above the content while it scrolls, such as a [SearchBar](/components/search-bar). */
  controls?: ReactNode;
  /** For a long list. The content takes all the height it can get, and always has a line above and below. */
  list?: boolean;
  /** The buttons at the bottom, in place of Cancel and Submit. `null` removes the whole row. */
  actions?: ReactNode;
  /** Drawn to the left of the buttons, such as a checkbox. The buttons then keep their own width. */
  footerStart?: ReactNode;
  /** The text of the submit button. It has no effect with your own `actions`. */
  submitLabel?: string;
  /** Turns off the submit button and its keyboard shortcut. */
  submitDisabled?: boolean;
  /** Shows moving dots on the submit button, and turns off its keyboard shortcut. */
  loading?: boolean;
  /** Classes for the window, such as a height. */
  className?: string;
  /** Called by the close button and by Cancel. */
  onClose?: () => void;
  /** Called by the submit button, and by Cmd or Ctrl with Enter. */
  onSubmit?: () => void;
  /** The content. A plain string becomes a paragraph, and elements stand below each other with space between them. It scrolls when it does not fit. */
  children?: ReactNode;
}

/** The window of every modal. Without `actions` it is a form. */
export function Modal({
  title, subtitle, subtitleIcon, iconUrl, badge, badgePosition = 'top', dismissable = true, progress, image, centered = Boolean(image), gradient, size, notice, controls, list, actions, footerStart, submitLabel = 'Submit', submitDisabled, loading, className, onClose, onSubmit, children,
}: ModalProps) {
  const spacious = centered || Boolean(gradient);
  const padding = spacious ? 'px-8' : 'px-6';
  const animated = image && /\.(?:gif|webp|a?png)(?:[?#]|$)/i.test(image);
  const spacer = dismissable && (gradient ? 'px-[26px]' : 'px-7');
  const hasContent = Children.toArray(children).some(Boolean);
  const width = size ?? (gradient || controls != null || footerStart != null || hasContent || list ? 'md' : 'sm');
  const headerOnly = !hasContent && !controls && !notice && actions === null;

  const step = progress && <div className={cn('w-[120px]', centered && 'mx-auto', image ? 'mb-4' : 'mb-6')}>{progress}</div>;
  const badgeElement = badge && <Badge variant="primary" className={cn(badgePosition === 'end' ? 'shrink-0' : ['mb-2 self-start', centered && 'self-center'])}>{badge}</Badge>;

  function submitWithKeyboard(event: KeyboardEvent) {
    if (event.key !== 'Enter' || !(event.metaKey || event.ctrlKey) || loading || submitDisabled) return;
    onSubmit?.();
  }

  return (
    <section
      aria-label={title}
      onKeyDown={submitWithKeyboard}
      className={cn(
        'relative flex w-full flex-col rounded-[12px] border border-dc-border-subtle bg-dc-modal-background pt-[var(--dc-modal-inset,0px)] font-dc text-dc-text shadow-dc-high',
        'dc-scrollbar [@media(max-height:550px)]:overflow-x-hidden [@media(max-height:550px)]:overflow-y-auto',
        SIZES[width],
        headerOnly && 'pb-6',
        className,
      )}
    >
      <header className={cn(
        'flex shrink-0 items-start pt-6', padding, spacious && 'pb-2', centered && 'text-center',
        gradient && [
          EXPRESSIVE_GRADIENTS[gradient === true ? 'purple' : gradient],
          'relative isolate before:absolute before:inset-x-[-1.5px] before:top-[calc(-1.5px-var(--dc-modal-inset,0px))] before:bottom-0 before:-z-1 before:rounded-t-[12px]',
          'before:bg-linear-to-r/oklab before:from-(--start) before:to-(--end) before:mask-[radial-gradient(100%_100%_at_50%_100%,transparent_60%,#000_100%)]',
        ],
      )}>
        {iconUrl && <img className="mt-[5px] mr-3 size-6 shrink-0 rounded-full object-cover" src={iconUrl} alt="" />}
        <div className={cn('flex min-w-0 flex-1 flex-col items-start gap-2', centered && 'items-center')}>
          {image && step}
          {image && (
            <div className={cn('flex justify-center [@media(max-height:430px)]:hidden', animated ? '-mx-3 w-[calc(100%+24px)] pb-1' : ['w-full pt-5 pb-4', spacer])}>
              <div className={cn('relative flex aspect-video w-full items-center justify-center [@media(max-height:720px)]:max-h-[15dvh]', animated ? 'max-w-[352px]' : 'max-w-[288px]')}>
                <img className="absolute max-h-full max-w-full" src={image} alt="" />
              </div>
            </div>
          )}
          {image && badgePosition === 'top' && badgeElement}
          <div className="flex w-full items-start">
            <div className={cn('min-w-0 flex-1', centered && !image && spacer)}>
              {!image && step}
              <div className={cn(badgePosition === 'end' && 'flex items-center gap-2', centered && 'justify-center')}>
                <h1 className={cn('min-w-0 text-[20px]/[1.2] font-semibold wrap-break-word text-dc-text-strong', (iconUrl || centered) && 'text-[24px]/[1.3333333333333333]')}>{title}</h1>
                {badgePosition === 'end' && badgeElement}
              </div>
            </div>
            {dismissable && (
              <Button
                icon="x-large"
                variant={gradient ? 'color-mix' : undefined}
                size="md"
                aria-label="Close"
                className={cn(gradient ? 'size-[38px]' : 'box-content size-[38px]', centered || image ? ['absolute right-2', gradient ? 'top-2' : 'top-[calc(8px+var(--dc-modal-inset,0px))]'] : ['-mt-4 ml-3', gradient ? '-mr-6' : '-mr-4'])}
                onClick={onClose}
              />
            )}
          </div>
          {!image && badgePosition === 'top' && badgeElement}
          {subtitle && (
            <div className={cn('flex w-full items-center gap-1 text-[16px]/[1.25] text-dc-text-subtle', centered && 'justify-center')}>
              {subtitleIcon && <Icon name={subtitleIcon} size={18} className="shrink-0" />}
              <div className="min-w-0 wrap-break-word">{subtitle}</div>
            </div>
          )}
        </div>
      </header>
      {notice && <div className={cn('shrink-0 pt-6', padding, spacious && 'pb-2')}>{notice}</div>}
      {(hasContent || controls) && <ModalBody padding={padding} controls={controls} list={list} hasFooter={actions !== null}>{children}</ModalBody>}
      {actions !== null && (
        <footer className={cn('mt-auto flex shrink-0 flex-wrap items-center gap-x-2 gap-y-6 pt-6 pb-6', padding, hasContent && !spacious && 'pt-4', spacious && 'pb-8')}>
          {footerStart && <div className="min-w-0 flex-1 pr-2">{footerStart}</div>}
          <div className={cn('flex max-w-full flex-wrap gap-2', footerStart ? 'ml-auto' : 'w-full *:flex-1')}>
            {actions ?? (
              <>
                <Button variant="secondary" size="md" onClick={onClose}>Cancel</Button>
                <Button size="md" variant="primary" loading={loading} disabled={submitDisabled} onClick={onSubmit}>{submitLabel}</Button>
              </>
            )}
          </div>
        </footer>
      )}
    </section>
  );
}

interface ModalBodyProps {
  padding: string;
  controls: ReactNode;
  list?: boolean;
  hasFooter: boolean;
  children: ReactNode;
}

const FADE_DISTANCE = 12;

function ModalBody({ padding, controls, list = false, hasFooter, children }: ModalBodyProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isScrollable, setIsScrollable] = useState(false);
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(true);
  const isLined = list || isScrollable;

  function measure() {
    const scroller = ref.current;
    if (!scroller) return;
    setIsScrollable(scroller.scrollHeight > scroller.clientHeight);
    setScrollbarWidth(scroller.offsetWidth - scroller.clientWidth);
    setIsAtStart(scroller.scrollTop <= FADE_DISTANCE);
    setIsAtEnd(scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight <= FADE_DISTANCE);
  }

  useLayoutEffect(() => {
    const scroller = ref.current;
    if (!scroller) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    for (const child of scroller.children) observer.observe(child);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className={cn('h-5 shrink-0', isLined && 'h-[25px] border-b border-dc-border-subtle', controls && 'h-6 border-b-0')} />
      {controls && <div className={cn('shrink-0', padding)}>{controls}</div>}
      <div className={cn('relative flex min-h-px flex-col', list ? 'h-screen min-h-16' : '[@media(max-height:550px)]:shrink-0')}>
        {controls && <div className={cn('pointer-events-none absolute top-0 right-4 left-0 z-1 h-10 bg-linear-to-b from-dc-modal-background to-transparent opacity-0 transition-opacity duration-200 ease-out', !isAtStart && 'opacity-100')} />}
        <div
          ref={ref}
          onScroll={measure}
          className={cn('dc-scrollbar overflow-x-hidden overflow-y-auto py-1', !list && '[@media(max-height:550px)]:overflow-visible', padding, controls && 'pt-3', isLined && 'py-3')}
          style={{ paddingRight: scrollbarWidth ? (padding === 'px-8' ? 32 : 24) - scrollbarWidth : undefined }}
        >
          {typeof children === 'string' ? <p className="text-[16px]/[1.25] wrap-break-word text-dc-text-subtle">{children}</p> : <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6">{children}</div>}
        </div>
        {!hasFooter && <div className={cn('pointer-events-none absolute right-4 bottom-0 left-0 h-15 rounded-bl-[12px] bg-linear-to-t from-dc-modal-background to-transparent opacity-0 transition-opacity duration-200 ease-out', !isAtEnd && 'opacity-100')} />}
      </div>
      {hasFooter ? <div className={cn('h-1 shrink-0', isLined && 'h-[9px] border-t border-dc-border-subtle')} /> : <div className={cn('h-5 shrink-0', padding === 'px-8' && 'h-7', isLined && 'h-0')} />}
    </>
  );
}

export interface ModalClassicProps {
  /** The large line at the top. Screen readers use it as the name of the window, also with your own `header`. */
  title: string;
  /** The text under the title. */
  subtitle?: ReactNode;
  /** Replaces the title, the subtitle and the close button. Add a `ModalClassicClose` to it to keep the button. */
  header?: ReactNode;
  /** The buttons, on a band at the bottom. */
  footer?: ReactNode;
  /** Classes for the window. */
  className?: string;
  /** Classes for the content. */
  bodyClassName?: string;
  /** Classes for the band at the bottom. */
  footerClassName?: string;
  /** Called by the close button. */
  onClose?: () => void;
  /** The content between the header and the buttons. It scrolls when it does not fit. */
  children?: ReactNode;
}

/** Discord's older window with a band behind the buttons. Creating a server and following a channel still use it. */
export function ModalClassic({ title, subtitle, header, footer, className, bodyClassName, footerClassName, onClose, children }: ModalClassicProps) {
  return (
    <section aria-label={title} className={cn('relative flex max-h-[722px] min-h-[222px] w-full max-w-[444px] flex-col rounded-[12px] border border-dc-border-normal bg-dc-modal-background font-dc text-dc-text shadow-dc-medium', className)}>
      {header ?? (
        <header className="relative shrink-0 px-4 pt-6 text-center">
          <h1 className="text-[24px]/[1.3333333333333333] font-bold text-dc-text-strong">{title}</h1>
          {subtitle && <div className="mt-2 text-[16px]/[1.25] whitespace-pre-line">{subtitle}</div>}
          <ModalClassicClose onClick={onClose} />
        </header>
      )}
      <div className={cn('dc-scrollbar-thin relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-6 pt-2', bodyClassName)}>{children}</div>
      {footer && <footer className={cn('flex shrink-0 rounded-b-[11px] bg-dc-modal-footer-background px-6 py-4', footerClassName)}>{footer}</footer>}
    </section>
  );
}

export function ModalClassicClose({ onClick }: {
  /** Called when it is clicked. */
  onClick?: () => void;
}) {
  return (
    <button type="button" aria-label="Close" className="dc-focus-ring absolute top-3 right-3 cursor-pointer rounded-[3px] p-1 text-dc-icon-strong opacity-50 transition-opacity duration-200 hover:text-dc-interactive-text-hover hover:opacity-100" onClick={onClick}>
      <Icon name="x-small" size={24} />
    </button>
  );
}
