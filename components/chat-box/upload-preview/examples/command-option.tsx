import { ChatBox } from '#components/chat-box';
import { UploadPreview, UploadPreviewDrop, UploadPreviewList } from '#components/upload-preview';

export default function UploadPreviewCommandOption() {
  return (
    <div className="grid w-[540px] gap-2 py-4">
      <ChatBox
        attachments={
          <UploadPreviewList>
            <UploadPreviewDrop optionName="banner" fileTypes="image" />
            <UploadPreviewDrop optionName="banner" selected />
          </UploadPreviewList>
        }
      />
      <ChatBox
        attachments={
          <UploadPreviewList>
            <UploadPreview optionName="banner" name="night.png" src="/images/media/city.webp" />
          </UploadPreviewList>
        }
      />
    </div>
  );
}
