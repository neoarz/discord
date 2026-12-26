import { ImageUpload } from '#components/image-upload';

export default function ImageUploadBasic() {
  return (
    <div className="w-[512px] grid gap-6 p-6">
      <div className="flex items-start gap-6">
        <ImageUpload showMinimumSize />
        <ImageUpload image="/images/servers/game-night.webp" removable />
        <ImageUpload image="/images/servers/game-night.webp" hint="Change Avatar" hovered />
      </div>
      <ImageUpload label="Change Home Header" variant="banner" />
      <ImageUpload label="Change Home Header" variant="banner" disabled />
    </div>
  );
}
