import { useRef, useState, type DragEvent } from 'react';
import { cn } from '#utils';
import { FileIcon } from '#components/file-icon';
import { Icon } from '#components/icon';
import { Tooltip } from '#components/tooltip';

const TYPE_ENDINGS: Readonly<Record<string, readonly string[]>> = {
  image: ['png', 'gif', 'jpg', 'jpeg', 'jfif', 'webp', 'avif'],
  video: ['mp4', 'mov', 'qt', 'webm'],
  audio: ['mp3', 'm4a', 'wav', 'ogg', 'opus', 'flac'],
};

export interface AppFileUploadFile {
  /** The name of the file. Its ending helps choose the icon. */
  readonly name: string;
  /** The media type from File.type. It picks the icon for pictures, videos and Photoshop files. */
  readonly contentType?: string;
  /** The URL of a small picture, for an image. */
  readonly src?: string;
}

export interface AppFileUploadProps {
  /** The files that were added. Change them yourself in `onSelect` and `onRemove`. */
  files?: readonly AppFileUploadFile[];
  /** The fewest files the app wants. It only changes the text. */
  minFiles?: number;
  /** The most files. With 1, the file takes the place of the field, and with more they stand below it. */
  maxFiles?: number;
  /** The kinds that fit: `image`, `video`, `audio`, or an ending such as `.pdf`. Without it, every file does. */
  fileTypes?: readonly string[];
  /** The largest size of a file, as it is written in the field. */
  maxSize?: string;
  /** Draws the field as if a file is dragged over it, for screenshots. */
  selected?: boolean;
  /** Draws a red border. */
  'aria-invalid'?: boolean;
  /** The id of the text that names the field. An AppField sets it for you. */
  'aria-labelledby'?: string;
  /** Classes for the box. */
  className?: string;
  /** Called with the files that were dropped or chosen, if all of them fit. */
  onSelect?: (files: readonly File[]) => void;
  /** Called in place of `onSelect` when there are too many files or one has the wrong type. Discord then opens a window that says so. */
  onReject?: (reason: 'count' | 'type') => void;
  /** Called by the trash button with the place of the file in `files`, counted from 0. */
  onRemove?: (index: number) => void;
}

const BODY_CLASS = 'flex flex-col items-center justify-center gap-2 text-center text-[16px]/[20px]';

export function AppFileUpload({ files = [], minFiles = 1, maxFiles = 1, fileTypes = [], maxSize = '10 MB', selected, 'aria-invalid': isInvalid, 'aria-labelledby': labelId, className, onSelect, onReject, onRemove }: AppFileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDraggedOver, setIsDraggedOver] = useState(false);
  const isDropping = selected || isDraggedOver;
  const endings = fileTypes.flatMap((type) => TYPE_ENDINGS[type]?.map((ending) => `.${ending}`) ?? type);

  function add(added: readonly File[]) {
    if (added.length === 0) return;
    if (files.length + added.length > maxFiles) onReject?.('count');
    else if (endings.length > 0 && !added.every(({ name }) => endings.some((ending) => name.toLowerCase().endsWith(ending)))) onReject?.('type');
    else onSelect?.(added);
  }

  function handleDragOver(event: DragEvent) {
    event.preventDefault();
    if (event.dataTransfer.types.includes('Files')) setIsDraggedOver(true);
  }

  if (maxFiles === 1 && files[0]) return <div role="group" aria-labelledby={labelId} className={className}><AppFileUploadRow file={files[0]} large onRemove={() => onRemove?.(0)} /></div>;
  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className={cn('rounded-[8px] border border-dc-input-border bg-dc-input-background font-dc text-dc-text-muted transition-colors duration-100 ease-in-out', isDropping && 'bg-dc-background-surface-highest', isInvalid && 'border-dc-border-feedback-critical', className)}
      onDragOver={handleDragOver}
      onDragLeave={({ currentTarget, relatedTarget }) => !(relatedTarget instanceof Node && currentTarget.contains(relatedTarget)) && setIsDraggedOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDraggedOver(false);
        add([...event.dataTransfer.files]);
      }}
    >
      <div className="relative mx-3 my-6">
        {files.length >= maxFiles ? (
          <div className={BODY_CLASS}>
            <Icon name="circle-check" size={20} className="text-dc-icon-strong" />
            <span className="text-dc-text-strong">File upload limit reached</span>
            <span className="text-[12px]/[16px]">Remove some files to upload new ones.</span>
          </div>
        ) : (
          <div className={cn(BODY_CLASS, isDropping && 'invisible')}>
            <Icon name="file-up" size={20} className="text-dc-icon-strong" />
            <span>
              Drop {maxFiles === 1 ? 'file' : 'files'} here or <button type="button" className="dc-focus-ring cursor-pointer rounded-[4px] text-dc-text-link hover:underline" onClick={() => inputRef.current?.click()}>browse</button>
            </span>
            <span className="text-[12px]/[16px]">{hint(minFiles, maxFiles, fileTypes, maxSize)}</span>
          </div>
        )}
        {isDropping && files.length < maxFiles && (
          <div className={cn(BODY_CLASS, 'absolute inset-0')}>
            <Icon name="file-up" size={20} className="text-dc-icon-strong" />
            <span className="text-dc-text-strong">Drop here to upload</span>
          </div>
        )}
      </div>
      {files.length > 0 && <div className="m-3 grid grid-cols-2 gap-2">{files.map((file, index) => <AppFileUploadRow key={`${index}:${file.name}`} file={file} onRemove={() => onRemove?.(index)} />)}</div>}
      <input
        ref={inputRef}
        type="file"
        hidden
        multiple={maxFiles > 1}
        accept={endings.join(',')}
        onChange={({ currentTarget }) => {
          add([...(currentTarget.files ?? [])]);
          currentTarget.value = '';
        }}
      />
    </div>
  );
}

function hint(min: number, max: number, types: readonly string[], maxSize: string): string {
  // Discord writes its own words first and endings last.
  const names = [...['image', 'video', 'audio'].filter((type) => types.includes(type)), ...types.filter((type) => type.startsWith('.')).toSorted()];
  const kind = names.length > 0 ? `${new Intl.ListFormat('en-US', { type: 'disjunction' }).format(names)} ` : '';
  if (min > 1) return `Upload ${min === max ? min : `${min}–${max}`} ${kind}files under ${maxSize}.`;
  if (max > 1) return `Upload up to ${max} ${kind}files under ${maxSize}.`;
  return `Upload ${kind ? `1 ${kind}` : 'a '}file under ${maxSize}.`;
}

interface AppFileUploadRowProps {
  file: AppFileUploadFile;
  /** The only file of a field takes its place. */
  large?: boolean;
  onRemove: () => void;
}

function AppFileUploadRow({ file: { name, src, contentType }, large, onRemove }: AppFileUploadRowProps) {
  const size = large ? 'size-12' : 'size-8';
  return (
    <div className={cn('group/file relative flex min-w-0 items-center gap-3 rounded-[8px] border border-dc-border-subtle bg-dc-background-surface-higher p-2 font-dc text-dc-text', large && 'bg-dc-background-surface-highest')}>
      {src ? <img className={cn('shrink-0 rounded-[4px] object-cover', size)} src={src} alt="" /> : <span className={cn('flex shrink-0 justify-center [&>svg]:h-full [&>svg]:w-auto', size)}><FileIcon name={name} contentType={contentType} /></span>}
      <span className={cn('line-clamp-2 min-w-0 font-medium wrap-anywhere', large ? 'text-[16px]/[20px]' : 'text-[12px]/[16px]')}>{name}</span>
      <span className="absolute -top-1.5 -right-1.5 flex overflow-hidden rounded-[8px] bg-dc-background-surface-high opacity-0 shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] motion-safe:hover:shadow-[var(--dc-shadow-border),var(--dc-shadow-medium)] outline outline-dc-border-subtle transition-opacity duration-100 ease-in-out group-focus-within/file:opacity-100 group-hover/file:opacity-100">
        <Tooltip label="Remove">
          <button type="button" aria-label={`Remove ${name}`} className="cursor-pointer p-1.5 text-dc-control-critical-secondary-text outline-none hover:bg-dc-interactive-background-hover focus-visible:bg-dc-interactive-background-hover active:bg-dc-interactive-background-active active:pt-[7px] active:pb-[5px]" onClick={onRemove}>
            <Icon name="trash" size={16} className="block" />
          </button>
        </Tooltip>
      </span>
    </div>
  );
}
