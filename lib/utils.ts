import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isImageUrl(value: string): boolean {
  return /^(https?:|data:|blob:|\.{0,2}\/)/i.test(value);
}

/** Browsers only offer the clipboard on `localhost` and over HTTPS, not to a phone on the same network. */
export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard) return navigator.clipboard.writeText(text);
  const field = document.createElement('textarea');
  field.value = text;
  field.style.cssText = 'position: fixed; opacity: 0';
  // An open dialog keeps the focus inside of it.
  (document.activeElement?.closest('dialog, [popover]') ?? document.body).append(field);
  const focused = document.activeElement;
  field.select();
  try {
    if (!document.execCommand('copy')) throw new Error('The browser did not copy the text');
  } finally {
    field.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
  }
}

const STEPS: Readonly<Record<string, (index: number) => number>> = {
  ArrowDown: (index) => index + 1,
  ArrowUp: (index) => Math.max(index, 0) - 1,
  Home: () => 0,
  End: () => -1,
};

interface ListKeyEvent {
  readonly key: string;
  readonly currentTarget: Element;
  preventDefault(): void;
}

export function moveFocus(event: ListKeyEvent, selector: string): void {
  const targets = [...event.currentTarget.querySelectorAll<HTMLElement>(selector)];
  const next = STEPS[event.key]?.(targets.findIndex((target) => target === document.activeElement));
  if (next === undefined || targets.length === 0) return;
  event.preventDefault();
  targets.at(next % targets.length)?.focus();
}

/** Discord uses a white ring on saturated backgrounds. The button's own fill sits inside the ring. */
export function setFocusRing(target: HTMLElement): void {
  target.style.removeProperty('--color-dc-focus-ring');
  if (!target.matches(':focus-visible')) return;
  for (let parent = target.parentElement; parent; parent = parent.parentElement) {
    const background = getComputedStyle(parent).backgroundColor;
    if (!background.startsWith('rgb')) continue;
    const [red = 0, green = 0, blue = 0, alpha = 1] = background.match(/[\d.]+/g)?.map(Number) ?? [];
    if (alpha <= 0.95) continue;
    const high = Math.max(red, green, blue);
    const low = Math.min(red, green, blue);
    const saturation = high === low ? 0 : (high - low) / (255 - Math.abs(high + low - 255));
    if (saturation > 0.4) target.style.setProperty('--color-dc-focus-ring', 'rgb(255 255 255 / 70%)');
    return;
  }
}
