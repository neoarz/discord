import { Icon } from '#components/icon';
import { Sticker } from '#components/sticker';

export interface ChatBoxStickersProps {
  /** The stickers to send. Discord allows only one at a time. */
  stickers: ChatBoxSticker[];
  /** Called by the cross of a sticker with its name. */
  onRemove?: (name: string) => void;
}

export interface ChatBoxSticker {
  /** The name in the tooltip. */
  name: string;
  /** The URL of the picture. */
  src: string;
}

/** The stickers you chose while there was already text in the box. Pass them to `attachments`. */
export function ChatBoxStickers({ stickers, onRemove }: ChatBoxStickersProps) {
  return (
    <>
      <div className="flex gap-1 pt-2.5 pb-[13px] pl-4">
        {stickers.map((sticker) => (
          <div key={sticker.name} className="relative">
            <Sticker {...sticker} size={48} />
            <button
              type="button"
              aria-label={`Remove attached ${sticker.name} sticker from message`}
              className="dc-focus-ring absolute top-0 -right-1 z-1 cursor-pointer rounded-full bg-dc-channel-text-area-background text-dc-interactive-text hover:text-dc-interactive-text-hover"
              onClick={() => onRemove?.(sticker.name)}
            >
              <Icon name="circle-x" size={16} />
            </button>
          </div>
        ))}
      </div>
      <div className="ml-4 border-t border-dc-border-subtle" />
    </>
  );
}
