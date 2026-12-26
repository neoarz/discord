import { FileIcon } from '#components/file-icon';

const FILES = ['a.pdf', 'a.aep', 'a.ai', 'a.zip', 'a.mp3', 'a.ts', 'a.txt', 'a.sketch', 'a.csv', 'a.bin', 'a.html'];
const CONTENT_TYPES = ['image/png', 'image/vnd.adobe.photoshop', 'video/mp4'];

export default function FileIconTypes() {
  return (
    <div className="w-[320px] flex flex-wrap gap-3 p-6">
      {FILES.map((name) => <FileIcon key={name} name={name} />)}
      {CONTENT_TYPES.map((contentType) => <FileIcon key={contentType} name="file" contentType={contentType} />)}
    </div>
  );
}
