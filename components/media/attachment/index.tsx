import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { cn } from '#utils';
import { FileIcon } from '#components/file-icon';
import { Icon, type IconName } from '#components/icon';
import { Popout, POPOUT_CLASS } from '#components/popout';
import { ProgressBar } from '#components/progress-bar';
import { Spinner } from '#components/spinner';
import { Tooltip } from '#components/tooltip';
import imageErrorImage from '#assets/image-error.svg';

export { AttachmentText, type AttachmentTextProps } from './attachment-text';

const ACTIONS = {
  edit: { icon: 'pencil', label: 'Modify Attachment', className: '' },
  delete: { icon: 'trash', label: 'Delete', className: 'dc-hover:bg-dc-control-critical-primary-background dc-hover:text-dc-control-critical-primary-text active:bg-dc-control-critical-primary-background-active active:text-white' },
  download: { icon: 'download', label: 'Download', className: '' },
} as const satisfies Record<string, { icon: IconName; label: string; className: string }>;

export type AttachmentAction = keyof typeof ACTIONS;

export interface AttachmentActionsProps {
  /** The buttons, from left to right. When they do not fit, the first ones are left out. */
  actions?: readonly AttachmentAction[];
  /** Classes for the row. It is invisible until something in it has focus, so add `opacity-100` to show it. */
  className?: string;
  /** Places the row inside the corner, as on a picture or video. Without it, the row sticks out of the corner, as on a file. */
  visual?: boolean;
  /** Called with the button that was clicked. */
  onAction?: (action: AttachmentAction) => void;
}

export function AttachmentActions({ actions = ['download'], className, onAction, visual }: AttachmentActionsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);
  useLayoutEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const observer = new ResizeObserver(() => {
      const { width, height } = parent.getBoundingClientRect();
      setLimit(visual && height < 40 ? 0 : Math.max(0, Math.floor((width - 8) / 32)));
    });
    observer.observe(parent);
    return () => observer.disconnect();
  }, [visual]);

  return (
    <div ref={ref} className={cn('absolute z-2 flex overflow-hidden rounded-[5px] bg-dc-background-base-low opacity-0 empty:hidden focus-within:opacity-100', visual ? 'top-1 right-1' : '-top-[9px] -right-[9px] outline outline-dc-background-base-lower', className)}>
      {actions.slice(Math.max(0, actions.length - limit)).map((action) => (
        <Tooltip key={action} label={ACTIONS[action].label}>
          <button
            type="button"
            aria-label={action === 'delete' ? 'Remove Message Attachment' : ACTIONS[action].label}
            className={cn('dc-focus-ring cursor-pointer p-1.5 text-dc-interactive-text dc-hover:bg-dc-interactive-background-hover dc-hover:text-dc-interactive-text-hover active:bg-dc-interactive-background-active active:text-dc-interactive-text-active', ACTIONS[action].className)}
            onClick={() => onAction?.(action)}
          >
            <Icon name={ACTIONS[action].icon} size={20} />
          </button>
        </Tooltip>
      ))}
    </div>
  );
}

export interface AttachmentProps {
  /** The file name. Its ending picks the icon. While several files upload, Discord writes `Uploading 3 Files` here. */
  name: string;
  /** The size as you want it written, such as `2.4 KB`. During an upload it is hidden at 0 and at 100 percent. */
  fileSize: string;
  /** How much is uploaded, from 0 to 100. It draws a bar in place of the size, and at 100 the word Processing. */
  progress?: number;
  /** How many files are ready to upload. It is written in place of the bar. */
  preparing?: {
    /** How many files are ready. */
    readonly done: number;
    /** How many files there are. With only one, the numbers are left out. */
    readonly total: number;
  };
  /** Writes that the upload failed. */
  failed?: boolean;
  /** The buttons in the corner while you point at the file. Without it there is only `download`. An upload has none. */
  actions?: readonly AttachmentAction[];
  /** Called with the button that was clicked. */
  onAction?: (action: AttachmentAction) => void;
  /** Called when the file name is clicked. An upload has no link. */
  onOpen?: () => void;
  /** Called by the cross of an upload, which stops it or removes one that failed. */
  onCancel?: () => void;
  /** Shows the buttons as if the pointer is over the file, for screenshots. */
  hovered?: boolean;
  /** Leaves out the space above that separates it from the text of a message. */
  flush?: boolean;
  /** Classes for the box. */
  className?: string;
}

export function Attachment({ name, fileSize, progress, preparing, failed, actions, onAction, onOpen, onCancel, hovered, flush, className }: AttachmentProps) {
  const isUpload = progress !== undefined || preparing !== undefined || failed;
  return (
    <div data-discord-nonvisual data-discord-hovered={hovered || undefined} className={cn('group/attachment relative flex w-[432px] max-w-full items-center gap-2 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-high p-4 shadow-dc-low', !flush && 'mt-2 [[data-discord-app-components]>[data-discord-nonvisual]+&]:mt-1', className)}>
      <FileIcon name={name} showType />
      {isUpload ? <Upload name={name} fileSize={fileSize} progress={progress} preparing={preparing} failed={failed} onCancel={onCancel} /> : <File name={name} fileSize={fileSize} onOpen={onOpen} />}
      {!isUpload && <AttachmentActions actions={actions} className="group-dc-hover/attachment:opacity-100" onAction={onAction} />}
    </div>
  );
}

function File({ name, fileSize, onOpen }: Pick<AttachmentProps, 'name' | 'fileSize' | 'onOpen'>) {
  return (
    <div className="flex-1 truncate">
      <button type="button" className="dc-focus-ring block max-w-full cursor-pointer truncate rounded-[4px] text-left text-[16px]/[1.25] font-(--dc-weight-body) text-dc-text-link hover:underline" onClick={onOpen}>{name}</button>
      <div className="text-[12px]/[16px] text-dc-text-muted">{fileSize}</div>
    </div>
  );
}

function Upload({ name, fileSize, progress = 0, preparing, failed, onCancel }: Pick<AttachmentProps, 'name' | 'fileSize' | 'progress' | 'preparing' | 'failed' | 'onCancel'>) {
  const isProcessing = preparing !== undefined || progress >= 100;
  const processing = preparing && preparing.total > 1 ? `Processing (${preparing.done}/${preparing.total})...` : 'Processing...';
  return (
    <>
      <div className="flex-1 truncate">
        <div className="flex items-end">
          <div className="truncate font-(--dc-weight-body) text-dc-interactive-text-active">{name}</div>
          {!isProcessing && progress > 0 && <div className="ml-1 shrink-0 text-dc-text-muted">— {fileSize}</div>}
        </div>
        <div className="mr-2 flex h-4 items-center text-[12px]/[16px] text-dc-text-muted">{failed ? 'Upload Failed' : isProcessing ? processing : <ProgressBar label={name} value={progress} size="lg" />}</div>
      </div>
      {!isProcessing && (
        <button type="button" aria-label={failed ? 'Delete' : 'Cancel'} className="dc-focus-ring -ml-1 cursor-pointer rounded-[4px] text-dc-interactive-text hover:text-dc-interactive-text-hover" onClick={onCancel}>
          <Icon name="x-small" size={24} />
        </button>
      )}
    </>
  );
}

export interface AttachmentImageErrorProps {
  /** The width the picture would have, in pixels. It is drawn at most 550 wide. */
  width?: number;
  /** The height the picture would have, in pixels. Without it, the box is 16 by 9. It is drawn at most 350 high. */
  height?: number;
  /** What the picture would show, for screen readers. */
  alt?: string;
  /** Classes for the box. */
  className?: string;
}

export function AttachmentImageError({ width = 400, height = width * 9 / 16, alt = 'Image', className }: AttachmentImageErrorProps) {
  return (
    <div className={cn('flex max-w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[8px] bg-black/4 py-2', className)} style={{ width: Math.min(width, 550, 350 * width / height), aspectRatio: width / height }}>
      <div className="min-h-0">
        <img className="max-h-full max-w-40 object-contain" src={imageErrorImage} alt={alt} />
      </div>
      <span className="shrink-0 text-[14px]/[18px] font-medium text-dc-text-subtle">Image failed to load.</span>
    </div>
  );
}

export function AttachmentLoading() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <span aria-hidden={!visible} className={cn('pointer-events-none absolute end-1 top-1 flex size-6 overflow-hidden rounded-full bg-black/48 p-[3px] motion-safe:transition-opacity motion-safe:duration-800', !visible && 'opacity-0')}>
      <Spinner type="spinning-circle-simple" className="size-full opacity-75 *:size-full [&_circle]:stroke-white" />
    </span>
  );
}

export interface AttachmentImageProps {
  /** The URL of the picture. */
  src: string;
  /** The most it is wide, in pixels. It never gets wider than 550, or higher than 350. */
  width?: number;
  /** The height of the picture in pixels. Reserves its space while loading and if it fails. */
  height?: number;
  /** What the picture shows, for screen readers and for `showAlt`. */
  alt?: string;
  /** Draws the ALT button, which opens the text of `alt`. It needs `alt`. */
  showAlt?: boolean;
  /** The buttons in the corner while you point at the picture. Without it there are none. */
  actions?: readonly AttachmentAction[];
  /** Called with the button that was clicked. */
  onAction?: (action: AttachmentAction) => void;
  /** Called when the picture is clicked. Discord then opens it over the whole window. */
  onOpen?: () => void;
  /** Shows the buttons as if the pointer is over the picture, for screenshots. */
  hovered?: boolean;
}

export function AttachmentImage({ src, width = 400, height, alt, showAlt, actions = [], onAction, onOpen, hovered }: AttachmentImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const [loaded, setLoaded] = useState<{ src: string; width: number; height: number }>();
  const natural = loaded?.src === src ? loaded : undefined;
  if (failedSrc === src) return <AttachmentImageError width={width} height={height} alt={alt} />;
  const limit = Math.min(550, width);
  // Without a width of its own, a box around a large picture gets as wide as the file.
  const fitted = natural ? Math.min(limit, natural.width, 350 * natural.width / natural.height) : height ? Math.min(limit, 350 * width / height) : undefined;

  function measure({ naturalWidth, naturalHeight }: HTMLImageElement) {
    if (naturalWidth > 0 && (natural?.width !== naturalWidth || natural.height !== naturalHeight)) setLoaded({ src, width: naturalWidth, height: naturalHeight });
  }

  return (
    <div data-discord-hovered={hovered || undefined} className={cn('group/image relative w-fit rounded-[8px]', !natural && 'bg-black/4')} style={{ width: fitted, aspectRatio: !natural && height ? width / height : undefined, maxWidth: `min(100%, ${limit}px)` }}>
      <img
        ref={(image) => { if (image?.complete) measure(image); }}
        onLoad={({ currentTarget }) => measure(currentTarget)}
        className="block max-h-[350px] max-w-full cursor-zoom-in rounded-[8px]"
        src={src}
        alt={alt ?? 'Image'}
        onError={() => setFailedSrc(src)}
      />
      {onOpen && <button type="button" aria-label={alt || 'Image'} className="dc-focus-ring absolute inset-0 cursor-zoom-in rounded-[8px]" onClick={onOpen} />}
      {!natural && <AttachmentLoading key={src} />}
      {actions.length > 0 && <AttachmentActions visual actions={actions} className="group-dc-hover/image:opacity-100" onAction={onAction} />}
      {showAlt && alt && <AttachmentAltButton>{alt}</AttachmentAltButton>}
    </div>
  );
}

export interface AttachmentAltButtonProps {
  /** Classes for the button, such as its position over a video. */
  className?: string;
  /** The description that opens beside the button. */
  children: string;
  /** `sm` is for small pictures. */
  size?: 'sm' | 'md';
}

export function AttachmentAltButton({ children, size = 'md', className }: AttachmentAltButtonProps) {
  return (
    <Popout content={<AltText>{children}</AltText>}>
      <button
        type="button"
        aria-label="Image Description (Alt Text)"
        className={cn(
          'dc-focus-ring absolute start-[4.5px] bottom-1 z-1 cursor-pointer rounded-[4px] bg-black/60 font-semibold text-white transition-[background-color] duration-200 ease-in-out hover:bg-black/80 focus:bg-black active:bg-dc-background-mod-normal in-inert:hidden',
          size === 'sm' ? 'px-1 text-[12px]/[18px]' : 'px-2 py-[7px] text-[14px]/[18px]',
          className,
        )}
      >
        ALT
      </button>
    </Popout>
  );
}

function AltText({ children }: { children: string }) {
  return (
    <div role="dialog" aria-label="Image Description (Alt Text)" className={cn(POPOUT_CLASS, 'flex max-w-[360px] flex-col px-3 py-[13.5px]')}>
      <span className="mb-[9.5px] text-[14px]/[16px] font-medium">Image Description (Alt Text)</span>
      <span className="text-[16px]/[20px] break-words">{children}</span>
    </div>
  );
}
