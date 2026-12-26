import { TitleBar, TitleBarButton, TitleBarHistory } from '#components/title-bar';

export default function TitleBarBasic() {
  return (
    <div className="w-[700px] shrink-0">
      <TitleBar title="Game Night" iconUrl="/images/servers/game-night.webp" history={<TitleBarHistory />}>
        <TitleBarButton icon="inbox" label="Inbox" unread />
        <TitleBarButton icon="circle-question" label="Help" />
      </TitleBar>
    </div>
  );
}
