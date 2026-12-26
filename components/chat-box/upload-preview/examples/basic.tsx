import { ChatBox } from '#components/chat-box';
import { UploadPreview, UploadPreviewList } from '#components/upload-preview';

export default function UploadPreviewBasic() {
  return (
    <div className="grid w-[540px] gap-2 py-4">
      <ChatBox
        defaultValue="look at this map"
        attachments={
          <UploadPreviewList>
            <UploadPreview name="map.png" src="/images/media/map.webp" alt="The new map" />
            <UploadPreview name="ending.png" src="/images/media/candles.webp" spoiler />
          </UploadPreviewList>
        }
      />
      <ChatBox
        attachments={
          <UploadPreviewList>
            <UploadPreview name="rules-for-game-night.pdf" />
          </UploadPreviewList>
        }
      />
    </div>
  );
}
