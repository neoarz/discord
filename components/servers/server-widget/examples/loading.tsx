import { ServerWidget } from '#components/server-widget';

export default function ServerWidgetLoading() {
  return (
    <div className="w-[350px]">
      <ServerWidget onlineCount={0} loading />
    </div>
  );
}
