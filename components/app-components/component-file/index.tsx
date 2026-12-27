import { cn } from '#utils';
import { Attachment } from '#components/attachment';
import { Spoiler } from '#components/spoiler';

export interface ComponentFileProps {
  /** The name of the file. Its ending sets the icon. */
  name?: string;
  /** The text under the name, such as `2.4 KB`. */
  fileSize?: string;
  /** Covers the file until it is clicked. The box is empty then, not blurred. */
  spoiler?: boolean;
  /** Called when the name is clicked. In Discord that opens the address of the file. */
  onOpen?: () => void;
  /** Called by the download button, which shows while you point at the file. */
  onDownload?: () => void;
  /** Classes for the box. */
  className?: string;
}

/** A hidden file is an empty box, unlike a picture, which is blurred. */
export function ComponentFile({ name = 'unknown', fileSize = '0 bytes', spoiler, onOpen, onDownload, className }: ComponentFileProps) {
  const file = <Attachment flush name={name} fileSize={fileSize} onOpen={onOpen} onAction={onDownload} className={spoiler ? undefined : cn('dc-app-component', className)} />;
  return spoiler ? <Spoiler className={cn('dc-app-component *:inert:opacity-0', className)}>{file}</Spoiler> : file;
}
