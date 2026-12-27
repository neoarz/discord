import { UploadPreview, UploadPreviewList } from '#components/upload-preview';

const CLIP = { title: 'Our new plaza', gameName: 'Minecraft', gameIcon: '/images/games/minecraft.webp', date: 'Yesterday', users: [{ name: 'neo', avatar: '/avatars/neo.webp' }, { name: 'sam', avatar: '/avatars/1.png' }] };

export default function UploadPreviewClipAndSmall() {
  return (
    <UploadPreviewList className="items-end">
      <UploadPreview name="clip.png" src="/images/media/plaza.webp" clip={CLIP} />
      <UploadPreview size="sm" name="city.png" src="/images/media/city.webp" />
      <UploadPreview size="sm" name="lagoon.png" src="/images/media/lagoon.webp" alt="A tropical lagoon" />
      <UploadPreview size="sm" name="rules.pdf" />
    </UploadPreviewList>
  );
}
