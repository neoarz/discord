import { ChatBox } from '#components/chat-box';
import { CommandForm } from '#components/command-form';
import { UploadPreview, UploadPreviewDrop, UploadPreviewList } from '#components/upload-preview';

const ICON = <img src="/avatars/bored.webp" alt="bored" />;

export default function UploadPreviewCommandOption() {
  return (
    <div className="grid w-[540px] gap-2 py-4">
      <ChatBox
        command={{ icon: ICON }}
        attachments={
          <UploadPreviewList>
            <UploadPreviewDrop optionName="banner" fileTypes="image" />
            <UploadPreviewDrop optionName="banner" selected />
          </UploadPreviewList>
        }
      >
        <CommandForm name="profile" options={[{ name: 'banner', selected: true }]} />
      </ChatBox>
      <ChatBox
        command={{ icon: ICON }}
        attachments={
          <UploadPreviewList>
            <UploadPreview optionName="banner" name="night.png" src="/images/media/city.webp" />
          </UploadPreviewList>
        }
      >
        <CommandForm name="profile" options={[{ name: 'banner', value: 'night.png' }]} />
      </ChatBox>
    </div>
  );
}
