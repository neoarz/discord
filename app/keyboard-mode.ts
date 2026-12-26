import { useEffect } from 'react';

export function useKeyboardMode() {
  useEffect(() => {
    const root = document.documentElement;
    const onKeyDown = ({ key }: KeyboardEvent) => {
      if (/^(Tab|Arrow)/.test(key)) root.dataset.keyboard = '';
    };
    const onPointerDown = () => {
      delete root.dataset.keyboard;
    };
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);
}
