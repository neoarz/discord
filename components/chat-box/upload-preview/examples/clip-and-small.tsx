import { UploadPreview, UploadPreviewList } from '#components/upload-preview';

const CLIP = { title: 'Our new plaza', gameName: 'Minecraft', gameIcon: '/images/games/minecraft.png', date: 'Yesterday', users: [{ name: 'neo', avatar: '/avatars/neo.png' }, { name: 'sam', avatar: '/avatars/1.png' }] };

export default function UploadPreviewClipAndSmall() {
  return (
    <UploadPreviewList className="items-end">
      <UploadPreview name="clip.png" src="/images/media/plaza.png" clip={CLIP} />
      <UploadPreview size="sm" name="city.png" src="/images/media/city.png" />
      <UploadPreview size="sm" name="lagoon.png" src="/images/media/lagoon.png" spoiler />
      <UploadPreview size="sm" name="rules.pdf" />
    </UploadPreviewList>
  );
}
