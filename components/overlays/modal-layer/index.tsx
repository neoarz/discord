import { isValidElement, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '#utils';
import { ModalClassic } from '#components/modal';

export interface ModalLayerProps {
  /** Whether the window is shown. It always needs a value, because the layer does not open or close by itself. */
  open: boolean;
  /** Called for Escape and for a click that starts and ends outside the window. Set `open` to `false` here, or the window stays. */
  onClose: () => void;
  /** Opens and closes without the zoom, as the quick switcher does. */
  instant?: boolean;
  /** The accessible name of the dialog. Without it, the layer takes the title of its child. */
  'aria-label'?: string;
  /** Classes for the dark layer. */
  className?: string;
  /** The window. It is in the page only while the layer is open. */
  children: ReactNode;
}

const CLOSE_MS = 240;

/** Typing starts in the first text field, but not in the note of a profile. `data-discord-autofocus` picks another element. The browser would focus the close button. */
const TEXT_FIELDS = 'input:not([type="hidden"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"], [type="button"], [type="submit"], [type="reset"], :disabled), textarea:enabled:not([data-discord-autofocus="false"])';

// Full height keeps the modal's width cap and reserves the desktop title bar.
const NARROW_CLASS = [
  '[@media(max-width:485px)]:p-0 [@media(max-width:485px)]:[--dc-modal-inset:32px] [@media(max-width:485px)]:*:h-full [@media(max-width:485px)]:*:rounded-none [@media(max-width:485px)]:*:border-0',
  '[@media(max-height:550px)_and_(pointer:coarse)]:p-0 [@media(max-height:550px)_and_(pointer:coarse)]:[--dc-modal-inset:32px] [@media(max-height:550px)_and_(pointer:coarse)]:*:h-full [@media(max-height:550px)_and_(pointer:coarse)]:*:rounded-none [@media(max-height:550px)_and_(pointer:coarse)]:*:border-0',
];

const MOTION_CLASS = [
  'transition-[display,overlay,background-color] transition-discrete duration-240 not-open:bg-transparent starting:bg-transparent',
  'motion-reduce:*:scale-100! *:transition-[opacity,scale] *:delay-64 *:duration-240 *:ease-dc-modal-in *:starting:scale-90 *:starting:opacity-0',
  'not-open:*:scale-90 not-open:*:opacity-0 not-open:*:delay-0 not-open:*:ease-dc-modal-out',
];

const CLASSIC_MOTION = [
  'transition-[display,overlay,background-color] transition-discrete duration-200 not-open:bg-transparent starting:bg-transparent',
  'motion-reduce:*:scale-100! *:transition-[opacity,scale] *:duration-200 *:ease-[cubic-bezier(.333333,.666667,.666667,1)]',
  '*:starting:scale-70 *:starting:opacity-0 not-open:*:scale-70 not-open:*:opacity-0',
];

export function ModalLayer({ open, onClose, instant, className, children, 'aria-label': label }: ModalLayerProps) {
  const modal = isValidElement<{ title?: string }>(children) ? children : null;
  const classic = modal?.type === ModalClassic;
  const ref = useRef<HTMLDialogElement>(null);
  /** A click also reaches the layer when someone selects text in the window and lets go outside of it. */
  const startedOutside = useRef(false);
  const [isPresent, setIsPresent] = useState(open);
  if (open && !isPresent) setIsPresent(true);
  const [forcedCloses, setForcedCloses] = useState(0);

  useEffect(() => {
    const layer = ref.current;
    if (!open) {
      layer?.close();
      return;
    }
    layer?.showModal();
    const target = layer?.querySelector<HTMLElement>('[data-discord-autofocus="true"]') ?? [...(layer?.querySelectorAll<HTMLElement>(TEXT_FIELDS) ?? [])].find((field) => field.checkVisibility());
    target?.focus();
  }, [open, forcedCloses]);

  useEffect(() => {
    if (open) return;
    const timer = setTimeout(() => setIsPresent(false), classic ? 200 : CLOSE_MS);
    return () => clearTimeout(timer);
  }, [open, classic]);

  /** The browser can close the dialog without asking, such as for a second Escape. It opens again if `open` stays `true`. */
  function handleForcedClose() {
    if (!open) return;
    onClose();
    setForcedCloses(forcedCloses + 1);
  }

  return (
    <dialog
      ref={ref}
      aria-label={label ?? (typeof modal?.props.title === 'string' ? modal.props.title : undefined)}
      className={cn('@container/modal fixed inset-0 m-0 size-full max-h-none max-w-none grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] place-items-center bg-dc-background-scrim px-6 py-14 text-left font-dc backdrop:bg-transparent open:grid', NARROW_CLASS, !instant && (classic ? CLASSIC_MOTION : MOTION_CLASS), className)}
      onCancel={(event) => {
        // A file input inside sends this event too.
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        onClose();
      }}
      onClose={handleForcedClose}
      onPointerDown={({ target, currentTarget }) => {
        startedOutside.current = target === currentTarget;
      }}
      onClick={({ target, currentTarget }) => target === currentTarget && startedOutside.current && onClose()}
    >
      {(open || (isPresent && !instant)) && children}
    </dialog>
  );
}
