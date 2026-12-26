import { FileUpload } from '#components/file-upload';

export default function FileUploadBasic() {
  return (
    <div className="w-[400px] grid gap-4 p-6">
      <FileUpload />
      <FileUpload defaultFileNames={['airhorn.mp3']} />
      <FileUpload aria-invalid defaultFileNames={['notes.txt']} />
      <FileUpload disabled />
    </div>
  );
}
