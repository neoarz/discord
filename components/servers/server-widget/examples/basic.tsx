import { ServerWidget, ServerWidgetChannel, ServerWidgetItem, ServerWidgetMembers } from '#components/server-widget';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const kim = { name: 'kim', avatar: '/avatars/5.png' };

export default function ServerWidgetBasic() {
  return (
    <div className="w-[350px]">
      <ServerWidget onlineCount={128}>
        <ServerWidgetChannel name="Lounge">
          <ServerWidgetItem user={neo} />
          <ServerWidgetItem user={kim} muted deafened />
        </ServerWidgetChannel>
        <ServerWidgetChannel name="Meeting" />
        <ServerWidgetMembers>
          <ServerWidgetItem user={neo} status="online" activity="Skylands" />
          <ServerWidgetItem user={{ name: 'sam', avatar: '/avatars/1.png' }} status="idle" />
          <ServerWidgetItem user={{ name: 'alex', avatar: '/avatars/2.png' }} status="dnd" />
          <ServerWidgetItem user={kim} status="online" />
        </ServerWidgetMembers>
      </ServerWidget>
    </div>
  );
}
