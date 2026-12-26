import { EMOJI_SECTIONS } from '#components/emoji';
import type { EmojiPickerSection } from '#components/emoji-picker';

/** Discord's own emoji, for `EmojiPicker`. Put servers and favorites before them. */
export const EMOJI_PICKER_SECTIONS: readonly EmojiPickerSection[] = EMOJI_SECTIONS;
