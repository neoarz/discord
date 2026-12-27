import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { cn } from '#utils';
import { Icon } from '#components/icon';

export interface ImageUploadProps extends Omit<ComponentProps<'input'>, 'name' | 'type' | 'value' | 'defaultValue' | 'width' | 'height' | 'onSelect'> {
  /** The accessible name. It is not drawn. */
  label?: string;
  /** A name, such as the one of a server. Its first letters stand in the box until there is a picture. */
  name?: string;
  /** Text over the box while you point at it, such as `Change Avatar`. */
  hint?: string;
  /** The URL of the picture. A picture someone chooses replaces it, until you set another URL. */
  image?: string;
  /** `square` is a box with equal sides. `banner` is as wide as its place, with a gradient until there is a picture. */
  variant?: 'square' | 'banner';
  /** Its height in pixels, and the width of a square. Without it, a square is 138 pixels and a banner 180. */
  size?: number;
  /** Writes the smallest size, 128 by 128 pixels, under the box until there is a picture. */
  showMinimumSize?: boolean;
  /** Shows a corner icon. Banners show one by default. */
  showIcon?: boolean;
  /** Shows the corner icon while disabled. Banners keep it by default. */
  showIconDisabled?: boolean;
  /** Shows a Remove button under an existing picture by default. */
  removable?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called with the file someone chooses. The picture is shown right away. */
  onSelect?: (file: File) => void;
  /** Called when the chosen file cannot be decoded as an image. */
  onImageError?: (message: string) => void;
  /** Called when someone removes the picture. It needs `removable`. */
  onRemove?: () => void;
}

export function ImageUpload({ label, name, hint, image, variant = 'square', size, showMinimumSize, showIcon = variant === 'banner', showIconDisabled = variant === 'banner', removable = true, hovered, disabled, onSelect, onImageError, onRemove, onChange, className, ...props }: ImageUploadProps) {
  const [chosen, setChosen] = useState<string>();
  const pending = useRef(0);
  const [error, setError] = useState<string>();
  const boxRef = useRef<HTMLDivElement>(null);
  const [isRemoved, setIsRemoved] = useState(false);
  const [previousImage, setPreviousImage] = useState(image);
  if (image !== previousImage) {
    setPreviousImage(image);
    setError(undefined);
    setChosen(undefined);
    setIsRemoved(false);
  }
  const shown = chosen ?? (isRemoved ? undefined : image);
  const isBanner = variant === 'banner';
  const height = size ?? (isBanner ? 180 : 138);

  useEffect(() => () => { pending.current++; }, [image, disabled]);

  async function choose(file: File) {
    const request = ++pending.current;
    const url = URL.createObjectURL(file);
    const preview = new Image();
    preview.src = url;
    try {
      await preview.decode();
    } catch {
      URL.revokeObjectURL(url);
      if (request !== pending.current) return;
      const message = 'Unable to process image';
      setError(message);
      onImageError?.(message);
      return;
    }
    if (request !== pending.current) return URL.revokeObjectURL(url);
    setError(undefined);
    setChosen(url);
    onSelect?.(file);
  }

  useEffect(() => () => {
    if (chosen) URL.revokeObjectURL(chosen);
  }, [chosen]);

  return (
    <div ref={boxRef} className={cn('font-dc text-center', !isBanner && 'w-fit', className)}>
      <label
        data-discord-hovered={hovered || undefined}
        className={cn(
          'group/image dc-focus-ring relative block cursor-pointer rounded-[12px] bg-cover bg-center bg-no-repeat has-disabled:cursor-not-allowed',
          !disabled && 'dc-hover:shadow-[inset_0_0_120px_var(--dc-opacity-black-76)]',
          !shown && (isBanner ? disabled ? 'bg-dc-primary-500' : 'bg-linear-45 from-dc-guild-boosting-blue to-dc-guild-boosting-purple' : !name && 'bg-dc-background-base-lowest'),
        )}
        style={{ width: isBanner ? undefined : height, height, backgroundImage: shown && `url("${shown}")` }}
      >
        <input
          type="file"
          accept=".jpg,.jpeg,.jfif,.png,.gif,.webp,.avif"
          aria-label={label ?? hint ?? 'Change Avatar'}
          disabled={disabled}
          className="peer sr-only"
          onChange={(event) => {
            onChange?.(event);
            const file = event.currentTarget.files?.[0];
            if (file) void choose(file);
          }}
          {...props}
        />
        {name && !shown && <span aria-hidden className="absolute inset-0 flex items-center justify-center text-[32px]/[40px] font-medium text-white group-dc-hover/image:invisible"><span className="overflow-hidden whitespace-nowrap">{name.replace(/'s /g, ' ').replace(/\w+/g, (word) => word.charAt(0)).replace(/\s/g, '')}</span></span>}
        {hint && !disabled && <span aria-hidden className="invisible absolute inset-0 flex items-center justify-center text-[12px]/[12px] whitespace-pre text-white group-dc-hover/image:visible">{hint}</span>}
        {(disabled ? showIconDisabled : showIcon) && <span className={cn('absolute flex size-7 items-center justify-center rounded-full text-dc-primary-500 shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] peer-disabled:opacity-50', disabled && !isBanner ? 'bg-dc-background-surface-high' : 'bg-white', isBanner ? 'top-4 right-4 text-dc-primary-400 dc-light:text-dc-primary-500' : "top-0 right-0 bg-(image:--dc-image-image-upload) bg-center bg-no-repeat dc-light:bg-(image:--dc-image-image-upload-light)")}>
          {isBanner && <Icon name={shown ? 'pencil' : 'image-plus'} size={18} />}
        </span>}
      </label>
      {error && !onImageError && <div role="alert" className="mt-2 text-[12px]/[16px] text-dc-text-feedback-critical">{error}</div>}
      {showMinimumSize && !shown && !disabled && <small className="mt-2.5 block text-[10px]/[normal] text-dc-text-muted">Minimum Size: <strong className="font-bold">128x128</strong></small>}
      {removable && shown && !disabled && (
        <button
          type="button"
          className="dc-focus-ring mt-3 cursor-pointer rounded-[4px] text-[14px]/[14px] font-semibold text-dc-interactive-text hover:text-dc-interactive-text-hover"
          onClick={() => {
            const input = boxRef.current?.querySelector('input');
            if (input) input.value = '';
            pending.current++;
            setError(undefined);
            setChosen(undefined);
            setIsRemoved(true);
            onRemove?.();
          }}
        >
          Remove
        </button>
      )}
    </div>
  );
}
