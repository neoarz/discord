import { useState } from 'react';
import { AppField } from '#components/app-field';
import { AppFileUpload, type AppFileUploadFile } from '#components/app-file-upload';

export default function AppFileUploadBasic() {
  const [files, setFiles] = useState<AppFileUploadFile[]>([{ name: 'party.jpg', src: '/images/media/party.webp' }, { name: 'rules.pdf' }]);
  return (
    <div className="grid w-[464px] gap-6 p-4">
      <AppField label="Your map" required>
        <AppFileUpload fileTypes={['image']} />
      </AppField>
      <AppField label="Pictures and documents" description="They stay private.">
        <AppFileUpload
          maxFiles={4}
          files={files}
          onSelect={(added) => setFiles([...files, ...added.map(({ name, type }) => ({ name, contentType: type }))])}
          onRemove={(index) => setFiles(files.toSpliced(index, 1))}
        />
      </AppField>
      <AppField label="Screenshots">
        <AppFileUpload maxFiles={2} files={[{ name: 'city.png', src: '/images/media/city.webp' }, { name: 'party.jpg', src: '/images/media/party.webp' }]} />
      </AppField>
    </div>
  );
}
