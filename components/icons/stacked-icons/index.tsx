import { cn } from '#utils';

const SQUIRCLE_PATH =
  'M0 0.464C0 0.301585 0 0.220377 0.0316081 0.158343C0.0594114 0.103776 0.103776 0.0594114 0.158343 0.0316081C0.220377 0 0.301585 0 0.464 0H0.536C0.698415 0 0.779623 0 0.841657 0.0316081C0.896224 0.0594114 0.940589 0.103776 0.968392 0.158343C1 0.220377 1 0.301585 1 0.464V0.536C1 0.698415 1 0.779623 0.968392 0.841657C0.940589 0.896224 0.896224 0.940589 0.841657 0.968392C0.779623 1 0.698415 1 0.536 1H0.464C0.301585 1 0.220377 1 0.158343 0.968392C0.103776 0.940589 0.0594114 0.896224 0.0316081 0.841657C0 0.779623 0 0.698415 0 0.536V0.464Z';

const SQUIRCLE_MASK = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'><path d='${SQUIRCLE_PATH}'/></svg>`)}") center / 100% 100%`;

/** Discord draws the picture of a server this large in both frames, so the one behind loses its edges. */
const SERVER_IMAGE_SIZE = 48;

export type StackedIconsShape = 'rounded' | 'squircle';

export interface StackedIconsProps {
  /** One or two image URLs: the one in front at the right, then the smaller, faded one behind it. */
  images: readonly [front: string, back?: string];
  /** `rounded` has corners of 12 pixels, for apps. `squircle` is the shape of server icons. Give two for a different shape in front and behind. */
  shape?: StackedIconsShape | readonly [front: StackedIconsShape, back: StackedIconsShape];
  /** Classes for the box around both pictures, 56 pixels wide. */
  className?: string;
}

export function StackedIcons({ images: [front, back], shape = 'rounded', className }: StackedIconsProps) {
  const [frontShape, backShape] = typeof shape === 'string' ? [shape, shape] : shape;
  return (
    <span className={cn('relative isolate flex w-14 items-center justify-end', className)}>
      {back && <span className="absolute top-1 left-0 opacity-60"><Frame image={back} size={40} shape={backShape} /></span>}
      <Frame image={front} size={48} shape={frontShape} />
    </span>
  );
}

function Frame({ image, size, shape }: { image: string; size: number; shape: StackedIconsShape }) {
  const isSquircle = shape === 'squircle';
  const imageSize = isSquircle ? SERVER_IMAGE_SIZE : size;
  return (
    <span className="relative block shrink-0" style={{ width: size, height: size }}>
      <span className={cn('flex size-full items-center justify-center overflow-hidden bg-dc-background-surface-high', !isSquircle && 'rounded-[12px]')} style={{ mask: isSquircle ? SQUIRCLE_MASK : undefined }}>
        <img className="max-w-none shrink-0" style={{ width: imageSize, height: imageSize }} src={image} alt="" />
      </span>
      {isSquircle ? (
        <svg className="absolute inset-0 overflow-visible stroke-dc-border-subtle" width={size} height={size} viewBox="0 0 1 1" fill="none" aria-hidden>
          <path d={SQUIRCLE_PATH} strokeWidth={1 / size} transform={`translate(${0.5 / size} ${0.5 / size}) scale(${1 - 1 / size})`} />
        </svg>
      ) : <span className="absolute inset-0 rounded-[12px] border border-dc-border-subtle" />}
    </span>
  );
}
