import { TitleBar, TitleBarButton, TitleBarHistory } from '#components/title-bar';

export default function TitleBarWindows() {
  return (
    <div className="w-[700px] shrink-0 grid gap-4">
      <TitleBar platform="windows" title="Direct Messages" icon="clyde" history={<TitleBarHistory platform="windows" canGoForward />}>
        <TitleBarButton icon="inbox" label="Inbox" selected />
        <TitleBarButton icon="circle-question" label="Help" hovered />
        <TitleBarButton icon="download" label="Update Ready!" variant="success" />
      </TitleBar>
      <TitleBar platform="windows" title="Friends" icon="friends" history={<TitleBarHistory platform="windows" canGoBack={false} />}>
        <TitleBarButton icon="inbox" label="Inbox" />
        <TitleBarButton icon="circle-question" label="Help" />
        <TitleBarButton icon="download" label="Downloading Update" variant="success" className="motion-safe:[&>svg]:animate-[dc-update-arrow_2s_ease-in-out_infinite]" disabled />
      </TitleBar>
      <TitleBar platform="windows" size="lg" title="Game Night" iconUrl="/images/servers/game-night.webp" history={<TitleBarHistory platform="windows" />}>
        <TitleBarButton icon="inbox" label="Inbox" />
        <TitleBarButton icon="circle-question" label="Help" />
      </TitleBar>
    </div>
  );
}
