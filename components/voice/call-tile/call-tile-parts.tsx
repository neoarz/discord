import type { ReactNode } from 'react';
import type { User } from '#components/avatar';
import { Button } from '#components/button';
import { DisplayName } from '#components/display-name';
import { tileAction } from './call-tile-frame';

export function CallTileName({ user, children }: { user: User; children?: ReactNode }) {
  return <span className="truncate"><DisplayName font={user.nameStyle?.font} className="text-inherit">{user.name}</DisplayName>{children}</span>;
}

export function CallTileHelpLink({ article, children }: { article: string; children: string }) {
  return <a href={`https://support.discord.com/hc/en-us/articles/${article}`} target="_blank" rel="noreferrer" onClick={tileAction()} className="pointer-events-auto text-dc-text-link hover:underline">{children}</a>;
}

interface CallTileMessageProps {
  title: ReactNode;
  image?: string;
  errorCode?: number;
  action?: string;
  onAction?: () => void;
  children?: ReactNode;
}

export function CallTileMessage({ title, image, errorCode, action, onAction, children }: CallTileMessageProps) {
  return (
    <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden p-1 text-center">
      {image && <img src={image} alt="" className="mb-4 hidden h-[88px] w-full object-contain @min-[400px]:block @min-[1000px]:h-[134px]" />}
      <span className="mb-1 text-[16px]/[20px] font-semibold text-white">{title}</span>
      {errorCode !== undefined && <span className="text-[14px]/[18px] font-semibold text-dc-text-muted">Error: {errorCode}</span>}
      <span className={errorCode === undefined ? 'text-[14px]/[18px] font-medium text-dc-primary-200' : 'text-[14px]/[18px] font-medium text-dc-primary-200 @max-[400px]:hidden'}>{children}</span>
      {action && <Button variant="secondary" className="pointer-events-auto mt-4 @max-[400px]:h-8 @max-[400px]:min-w-15 @max-[400px]:px-[11px] @max-[400px]:text-[14px]/[18px]" onClick={tileAction(onAction)}>{action}</Button>}
    </span>
  );
}
