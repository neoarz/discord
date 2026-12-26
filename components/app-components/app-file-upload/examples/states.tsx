import { AppField } from '#components/app-field';
import { AppFileUpload } from '#components/app-file-upload';

export default function AppFileUploadStates() {
  return (
    <div className="grid w-[464px] gap-6 p-4">
      <AppField label="Your map"><AppFileUpload selected /></AppField>
      <AppField label="Your map"><AppFileUpload files={[{ name: 'city.png', src: '/images/media/city.webp' }]} /></AppField>
      <AppField label="Your map" error="This field is required"><AppFileUpload aria-invalid /></AppField>
    </div>
  );
}
