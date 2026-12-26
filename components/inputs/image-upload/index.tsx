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
  /** Shows a Remove button under the picture, while there is one. */
  removable?: boolean;
  /** Draws it as if the pointer is over it, for screenshots. */
  hovered?: boolean;
  /** Called with the file someone chooses. The picture is shown right away. */
  onSelect?: (file: File) => void;
  /** Called when someone removes the picture. It needs `removable`. */
  onRemove?: () => void;
}

export function ImageUpload({ label = 'Upload Image', name, hint, image, variant = 'square', size, showMinimumSize, removable, hovered, disabled, onSelect, onRemove, onChange, className, ...props }: ImageUploadProps) {
  const [chosen, setChosen] = useState<string>();
  const boxRef = useRef<HTMLDivElement>(null);
  const [isRemoved, setIsRemoved] = useState(false);
  const [previousImage, setPreviousImage] = useState(image);
  if (image !== previousImage) {
    setPreviousImage(image);
    setChosen(undefined);
    setIsRemoved(false);
  }
  const shown = chosen ?? (isRemoved ? undefined : image);
  const isBanner = variant === 'banner';
  const height = size ?? (isBanner ? 180 : 138);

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
          !shown && (disabled ? 'bg-dc-primary-500' : isBanner ? 'bg-linear-45 from-dc-guild-boosting-blue to-dc-guild-boosting-purple' : !name && 'bg-dc-background-base-lowest'),
        )}
        style={{ width: isBanner ? undefined : height, height, backgroundImage: shown && `url("${shown}")` }}
      >
        <input
          type="file"
          accept="image/*"
          aria-label={label}
          disabled={disabled}
          className="peer sr-only"
          onChange={(event) => {
            onChange?.(event);
            const file = event.currentTarget.files?.[0];
            if (!file) return;
            setChosen(URL.createObjectURL(file));
            onSelect?.(file);
          }}
          {...props}
        />
        {name && !shown && <span aria-hidden className="absolute inset-0 flex items-center justify-center text-[32px]/[40px] font-medium text-white group-dc-hover/image:invisible"><span className="overflow-hidden whitespace-nowrap">{name.replace(/'s /g, ' ').replace(/\w+/g, (word) => word.charAt(0)).replace(/\s/g, '')}</span></span>}
        {hint && !disabled && <span aria-hidden className="invisible absolute inset-0 flex items-center justify-center text-[12px]/[12px] whitespace-pre text-white group-dc-hover/image:visible">{hint}</span>}
        <span className={cn('absolute flex size-7 items-center justify-center rounded-full bg-white text-dc-primary-500 shadow-[var(--dc-shadow-border),var(--dc-shadow-low)] peer-disabled:opacity-50', isBanner ? 'top-4 right-4' : "top-0 right-0 bg-(image:--dc-image-image-upload) bg-center bg-no-repeat dc-light:bg-(image:--dc-image-image-upload-light)")}>
          {isBanner && <Icon name={shown ? 'pencil' : 'image-plus'} size={18} />}
        </span>
      </label>
      {showMinimumSize && !shown && !disabled && <small className="mt-2.5 block text-[10px]/[normal] text-dc-text-muted">Minimum Size: <strong className="font-bold">128x128</strong></small>}
      {removable && shown && !disabled && (
        <button
          type="button"
          className="dc-focus-ring mt-2.5 cursor-pointer rounded-[4px] text-[14px]/[14px] font-semibold text-dc-interactive-text hover:text-dc-interactive-text-hover"
          onClick={() => {
            const input = boxRef.current?.querySelector('input');
            if (input) input.value = '';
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
