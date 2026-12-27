import type { ComponentProps, CSSProperties, ReactNode } from 'react';
import { cn } from '#utils';
import { FileIcon } from '#components/file-icon';
import crossImage from '#assets/upload-area/cross.png';
import lightImage from '#assets/upload-area/light.png';
import popImage from '#assets/upload-area/pop.png';
import sparkleImage from '#assets/upload-area/sparkle.png';

export interface UploadAreaProps extends Omit<ComponentProps<'div'>, 'title' | 'children'> {
  /** Where the file goes, such as `#general` or `@neo`. */
  destination?: string;
  /** Says "Insta Upload Mode!" in place of the destination, as while Shift is held. */
  instant?: boolean;
  /** The large line, for another text such as `Upload to thread`. */
  title?: ReactNode;
  /** The small text below it. */
  description?: ReactNode;
}

const ICONS = [
  { name: 'notes.txt', contentType: undefined, side: -1 },
  { name: 'main.ts', contentType: undefined, side: 1 },
  { name: 'photo.png', contentType: 'image/png', side: 0 },
] as const;

const SPRITES = [
  { image: 'sparkle', delay: 0, className: '-right-[15px] -bottom-10' },
  { image: 'sparkle', delay: 1.2, className: '-top-[67px] right-3' },
  { image: 'light', delay: 0.4, className: 'top-6 -right-[35px]' },
  { image: 'light', delay: 0.61, className: '-top-8 -left-2.5' },
  { image: 'cross', delay: 0.56, className: 'right-[100px] -bottom-[35px]' },
  { image: 'cross', delay: 0.8, className: 'bottom-[50px] -left-[70px]' },
  { image: 'pop', delay: 0.7, className: '-bottom-10 left-[50px]' },
] as const;

const STRIPS = {
  sparkle: { src: sparkleImage, size: 43, width: 774, last: -731, animation: '1.5s steps(17, start)' },
  pop: { src: popImage, size: 24, width: 840, last: -816, animation: '2.91667s steps(34, start)' },
  light: { src: lightImage, size: 20, width: 620, last: -600, animation: '2.58333s steps(30, start)' },
  cross: { src: crossImage, size: 25, width: 625, last: -600, animation: '2.08333s steps(23, start)' },
} as const;

type SpriteStyle = CSSProperties & { '--last-frame': string };
type IconStyle = CSSProperties & { '--side': number };

export function UploadArea({ destination = '#general', instant, title = instant ? 'Insta Upload Mode!' : <>Upload to <strong className="font-bold">{destination}</strong></>, description = 'You can add comments before uploading.\nHold shift to upload directly.', className, ...props }: UploadAreaProps) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-black/80 font-dc text-white', className)} {...props}>
      <div className="relative isolate flex h-[170px] w-[310px]">
        {SPRITES.map(({ image, delay, className: place }) => {
          const { src, size, width, last, animation } = STRIPS[image];
          const style: SpriteStyle = { '--last-frame': `${last}px`, width: size, height: size, backgroundImage: `url("${src}")`, backgroundSize: `${width}px ${size}px`, backgroundPosition: last, animation: `dc-upload-sprite ${animation} ${delay}s infinite forwards` };
          return <span key={`${image} ${delay}`} aria-hidden className={cn('absolute z-1 block opacity-95 motion-reduce:hidden', place)} style={style} />;
        })}
        <div className="absolute -inset-2.5 -z-1 rounded-[10px] bg-dc-brand-500 motion-safe:animate-[dc-upload-box_0.8s_ease] motion-reduce:inset-0" />
        <div className="flex flex-1 flex-col items-center justify-center rounded-[6px] border-2 border-dashed border-dc-opacity-white-40">
          <div aria-hidden className="relative h-[60px] w-[100px]">
            {ICONS.map(({ name, contentType, side }) => {
              const style: IconStyle = { '--side': side };
              return (
                <span key={name} className={cn('absolute inset-x-0', side === 0 ? '-top-20' : '-top-[70px]')}>
                  <span className={cn('flex h-[130px] transform-[translate(calc(var(--side)*44px),-6px)_rotate(calc(var(--side)*30deg))] items-center justify-center motion-safe:animate-[dc-upload-icon_0.8s_ease]', side === 0 && 'opacity-100!')} style={style}>
                    <span className={cn('flex', side === 0 && 'drop-shadow-[0_0_48px_rgb(88_101_242/0.5)]')}><FileIcon name={name} contentType={contentType} size="lg" /></span>
                  </span>
                </span>
              );
            })}
          </div>
          <div className="w-full animate-[dc-upload-text_1s_ease_0.175s_both] px-2 text-center text-[22px]/[1] font-bold">{title}</div>
          <div className="mt-1 animate-[dc-upload-text_1.25s_ease_0.185s_both] px-2 text-center text-[12px]/[16px] whitespace-pre-wrap">{description}</div>
        </div>
      </div>
    </div>
  );
}
