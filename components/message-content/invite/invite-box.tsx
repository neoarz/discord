import type { ReactNode } from 'react';
import { cn } from '#utils';

export function InviteBox({ title, strong, className, children }: { title?: string; strong?: boolean; className?: string; children: ReactNode }) {
  return (
    <section className={cn('w-full max-w-[432px] min-w-40 rounded-[12px] border border-dc-border-subtle bg-dc-background-surface-high p-4 text-dc-text select-none', strong && 'rounded-[8px]', className)}>
      {title && <h3 className={cn('mb-3 truncate text-[14px]/[18px] font-medium text-dc-text-muted', strong && 'text-[16px]/[20px] font-bold text-dc-interactive-text')}>{title}</h3>}
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </section>
  );
}

export function InviteText({ title, titleClass = 'mb-0.5 font-semibold text-dc-text-strong', children }: { title: ReactNode; titleClass?: string; children?: ReactNode }) {
  return (
    <div className="min-w-px">
      <strong className={cn('block truncate text-[16px]/[20px]', titleClass)}>{title}</strong>
      <span className="block text-[14px]/[16px] text-dc-interactive-text">{children}</span>
    </div>
  );
}
