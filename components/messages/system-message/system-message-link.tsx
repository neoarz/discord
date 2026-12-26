import type { KeyboardEvent, ReactNode } from 'react';

export function SystemMessageLink({ children, color, onClick }: {
  /** The name, or the words of the link. */
  children: ReactNode;
  /** Any CSS color, usually the role color of a person. */
  color?: string;
  /** Called when it is clicked. */
  onClick?: () => void;
}) {
  function clickOnKey(event: KeyboardEvent) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onClick?.();
  }
  return <span role="button" tabIndex={0} className="dc-focus-ring cursor-pointer rounded-[4px] font-(--dc-weight-link) text-dc-interactive-text-active hover:underline" style={{ color }} onClick={onClick} onKeyDown={clickOnKey}>{children}</span>;
}
