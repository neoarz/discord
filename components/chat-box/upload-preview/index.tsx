import { useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { ClipHeader, type ClipHeaderProps } from '#components/clip';
import { FileIcon } from '#components/file-icon';
import { Icon, type IconName } from '#components/icon';
import { Tooltip } from '#components/tooltip';
import fileUploadImage from '#assets/file-upload.svg';

const VIDEO_NAME = /\.(?:mp4|webm|mov)$/i;

/** The row above the text. Pass it to `attachments` of a ChatBox. */
export function UploadPreviewList({ className, ...props }: ComponentProps<'ul'>) {
  return <ul className={cn('dc-scrollbar isolate flex gap-6 overflow-x-auto px-2.5 pt-5 pb-2.5', className)} {...props} />;
}

export interface UploadPreviewProps extends Omit<ComponentProps<'li'>, 'children'> {
  /** The file name with its extension. The extension chooses the icon, and `mp4`, `webm` or `mov` make it a video. */
  name: string;
  /** The URL of a picture or video to show. Leave it out for other files, which show an icon. */
  src?: string;
  /** The description of the picture. It adds an Alt label in the corner. */
  alt?: string;
  /** Blurs the picture under the word Spoiler. A file with only an icon gets a small label. */
  spoiler?: boolean;
  /** Says Processing in place of the picture, while Discord makes the file smaller. */
  processing?: boolean;
  /** `sm` is 80 pixels including its border, for the pictures of a new forum post. It has no name, and its buttons show while you point at it. */
  size?: 'sm' | 'md';
  /** Makes the file a clip: its title, game and people lie over the video, and the title stands in place of the file name. */
  clip?: Pick<ClipHeaderProps, 'title' | 'gameName' | 'gameIcon' | 'date' | 'users'>;
  /** The option of a command the file belongs to, before the file name. It leaves only the remove button. */
  optionName?: string;
  /** Called by the eye button with the new value for `spoiler`. */
  onSpoilerChange?: (spoiler: boolean) => void;
  /** Open a picture after it has been revealed. */
  onOpen?: () => void;
  /** Called by the pencil button. */
  onEdit?: () => void;
  /** Called by the trash button. */
  onRemove?: () => void;
}

export function UploadPreview({ name, src, alt, spoiler = false, processing, size = 'md', clip, optionName, className, onSpoilerChange, onOpen, onEdit, onRemove, ...props }: UploadPreviewProps) {
  const [brokenVideo, setBrokenVideo] = useState<string>();
  const [revealed, setRevealed] = useState<string>();
  if (revealed && (!spoiler || revealed !== src)) setRevealed(undefined);
  const hidden = spoiler && (!src || revealed !== src);
  const isVideo = VIDEO_NAME.test(name);
  const isSmall = size === 'sm';
  const mediaClass = cn(isSmall ? 'size-full rounded-[12px] object-cover' : 'max-w-full rounded-[8px] object-contain', hidden && 'pointer-events-none blur-[44px]');
  const noun = clip ? 'Clip' : 'Attachment';
  return (
    <li className={cn('group/upload relative flex shrink-0 flex-col rounded-[8px] border border-dc-border-normal shadow-dc-low', isSmall ? 'size-20' : 'size-[218px] bg-dc-background-surface-high p-2', className)} {...props}>
      <div className="relative flex h-full flex-col">
        {processing ? (
          <span className="text-[14px]/[18px]">Processing...</span>
        ) : src && src !== brokenVideo ? (
          <div className={cn('group/media relative mt-auto flex min-h-0 justify-center overflow-hidden rounded-[8px]', isSmall && 'h-full', hidden && 'bg-dc-spoiler-hidden-background hover:bg-dc-spoiler-hidden-background-hover')}>
            {isVideo ? <video className={mediaClass} src={src} muted preload="metadata" aria-hidden onError={() => setBrokenVideo(src)} /> : <img className={mediaClass} src={src} alt={alt ?? ''} />}
            {clip && <div inert className="absolute top-0 left-0 w-[200%] origin-top-left scale-50"><ClipHeader {...clip} className="rounded-[12px]" /></div>}
            {(hidden || !isVideo) && (
              <button
                type="button"
                aria-label={hidden ? 'Spoiler' : `Open expanded image view for ${name}${alt ? ` with description ${alt}` : ''}`}
                className="dc-focus-ring absolute inset-0 cursor-pointer -outline-offset-2"
                onClick={() => hidden ? setRevealed(src) : onOpen?.()}
              >
                {hidden && <span className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full bg-black/60 px-3 py-2 text-[15px]/[15px] font-semibold tracking-[0.5px] text-dc-primary-200 uppercase group-hover/media:bg-black/88 group-hover/media:text-white">Spoiler</span>}
              </button>
            )}
            <UploadPreviewTags alt={alt} spoiler={spoiler && !hidden} />
          </div>
        ) : (
          <div className={cn('relative flex shrink-0 items-center justify-center', isSmall ? 'h-full' : 'h-36')}>
            <span className={cn(isSmall && 'scale-80')}><FileIcon name={name} contentType={isVideo ? 'video/mp4' : undefined} size="lg" /></span>
            <UploadPreviewTags spoiler={spoiler} />
          </div>
        )}
        {!isSmall && <div className="mt-auto">
          <div className={cn('mt-2 truncate', optionName ? 'text-[16px]/[20px]' : 'text-[14px]/[18px]')}>
            {optionName && `${optionName}: `}
            <span className={cn(optionName && 'text-dc-text-brand')}>{clip ? clip.title || 'Untitled' : name}</span>
          </div>
        </div>}
        <div role="group" aria-label="Upload Attachment Utilities" className={cn('absolute top-0 right-0 z-5 flex translate-x-1/4 -translate-y-1/4 items-center overflow-hidden rounded-[4px] bg-dc-background-surface-highest shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] transition-shadow duration-100 ease-out motion-safe:hover:shadow-[var(--dc-shadow-border),var(--dc-shadow-medium)]', isSmall ? 'h-6 opacity-0 group-focus-within/upload:opacity-100 group-hover/upload:opacity-100' : 'h-8')}>
          {!optionName && <UploadAction small={isSmall} icon={spoiler ? 'eye-slash' : 'eye'} label={`Spoiler ${noun}`} onClick={() => onSpoilerChange?.(!spoiler)} />}
          {!optionName && <UploadAction small={isSmall} icon="pencil" label={clip ? 'Edit Clip' : 'Modify Attachment'} onClick={onEdit} />}
          <UploadAction small={isSmall} icon="trash" label={`Remove ${noun}`} onClick={onRemove} />
        </div>
      </div>
    </li>
  );
}

function UploadAction({ small, icon, label, onClick }: { small: boolean; icon: IconName; label: string; onClick?: () => void }) {
  return (
    <Tooltip label={label}>
      <button
        type="button"
        aria-label={label}
        onClick={onClick}
        className={cn('dc-focus-ring flex cursor-pointer items-center justify-center p-1 -outline-offset-2 hover:bg-dc-interactive-background-hover active:bg-dc-interactive-background-active active:pt-[5px] active:pb-[3px]', small ? 'h-6 min-w-[26px]' : 'size-8', icon === 'trash' ? 'text-dc-control-critical-secondary-text' : 'text-dc-interactive-text hover:text-dc-interactive-text-hover active:text-dc-interactive-text-active')}
      >
        <Icon name={icon} size={small ? 16 : 20} />
      </button>
    </Tooltip>
  );
}

function UploadPreviewTags({ alt, spoiler }: { alt?: string; spoiler?: boolean }) {
  if (!alt && !spoiler) return null;
  const tag = 'rounded-[3px] bg-dc-text p-[3px] text-[10px]/[12px] font-semibold text-black uppercase mix-blend-screen dc-light:text-white dc-light:mix-blend-multiply';
  return (
    <span className="pointer-events-none absolute bottom-[3px] left-[3px] flex gap-1">
      {alt && <span className={tag}>Alt</span>}
      {spoiler && <span className={tag}>Spoiler</span>}
    </span>
  );
}

export interface UploadPreviewDropProps extends Omit<ComponentProps<'li'>, 'children'> {
  /** The name of the option, in the top right corner. */
  optionName: string;
  /** The kinds of files that fit, such as `image or video`. It becomes part of the sentence. */
  fileTypes?: string;
  /** Makes the dashed edge and the name blue, while a file is dragged over it. */
  selected?: boolean;
  /** Called when you click the square. Open the file dialog yourself. */
  onBrowse?: () => void;
}

export function UploadPreviewDrop({ optionName, fileTypes, selected, className, onBrowse, ...props }: UploadPreviewDropProps) {
  return (
    <li className={cn('relative size-[220px] shrink-0 rounded-[8px] border-2 border-dashed bg-dc-background-surface-high p-2 shadow-dc-low', selected ? 'border-dc-text-link' : 'border-dc-text', className)} {...props}>
      <span className={cn('absolute right-4 rounded-[4px] bg-dc-background-base-lowest px-1.5 py-0.5 text-[16px]/[16px]', selected && 'text-dc-text-link')}>{optionName}</span>
      <button type="button" className="dc-focus-ring flex size-full cursor-pointer items-center justify-center rounded-[8px]" onClick={onBrowse}>
        <span className="flex w-4/5 flex-col items-center text-center text-[14px]/[18px]">
          <img className="h-[100px]" src={fileUploadImage} alt="" />
          Drag and drop or click to upload {fileTypes ?? ''} file
        </span>
      </button>
    </li>
  );
}
