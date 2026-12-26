import type { ReactNode, SyntheticEvent } from 'react';
import { cn } from '#utils';

export interface EmptyStateProps {
  /** The URL of the picture above the title. */
  image?: string;
  /** The URL of a picture that replaces `image` in the light theme. */
  imageLight?: string;
  /** The width of the picture in pixels. It does not shrink in a narrow place. */
  imageWidth?: number;
  /** The height of the picture in pixels. The space stays empty when the picture does not load. */
  imageHeight?: number;
  /** The heading under the picture. */
  title?: string;
  /** Buttons in a row under the text. */
  actions?: ReactNode;
  /** Classes for the outer box, which is at most 440 pixels wide and centers its content. */
  className?: string;
  /** The text under the title. */
  children?: ReactNode;
}

export function EmptyState({ image, imageLight, imageWidth, imageHeight, title, actions, className, children }: EmptyStateProps) {
  const imageSize = { width: imageWidth, height: imageHeight };
  return (
    <div className={cn('mx-auto flex size-full max-w-[440px] flex-col items-center justify-center text-center font-dc text-dc-text-muted', className)}>
      {image && <img key={image} className={cn('mb-10 max-w-none shrink-0', imageLight && 'dc-light:hidden')} style={imageSize} src={image} alt="" onError={hideFrame} />}
      {imageLight && <img key={imageLight} className="mb-10 hidden max-w-none shrink-0 dc-light:block" style={imageSize} src={imageLight} alt="" onError={hideFrame} />}
      {title && <h2 className="text-[20px]/[24px] font-semibold">{title}</h2>}
      {children != null && children !== false && <div className="mt-2 text-[16px]/[20px]">{children}</div>}
      {actions && <div className="mt-6 flex gap-2">{actions}</div>}
    </div>
  );
}

/** A missing picture leaves an empty place, without the browser's frame. */
function hideFrame({ currentTarget }: SyntheticEvent<HTMLImageElement>) {
  currentTarget.style.visibility = 'hidden';
}
