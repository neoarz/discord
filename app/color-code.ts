import { highlight, isColored } from '../components/message-content/code-block/code-block-highlight';
import type { CodeText } from './page';

/** Runs while the site is built, because the highlighter is large. */
export async function toCodeText(text: string, language: string): Promise<CodeText> {
  return { text, html: (language && isColored(text) && (await highlight(text, language))) || undefined };
}
