import { MemberListItem, MemberListGroup, MemberList } from '#components/member-list';

const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const bored = { name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' } as const;

export default function MemberListBasic() {
  return (
    <div className="w-[265px]">
      <MemberList>
        <MemberListGroup name="Moderators" count={1}>
          <MemberListItem user={sam} owner activity="Minecraft" activityIcon="game-controller" />
        </MemberListGroup>
        <MemberListGroup name="Online" count={2}>
          <MemberListItem user={bored} />
          <MemberListItem user={neo} status="idle" activity="Back in five minutes" boostingSince="Mar 3, 2025" />
        </MemberListGroup>
        <MemberListGroup name="Offline" count={1}>
          <MemberListItem user={{ name: 'alex', avatar: '/avatars/2.png' }} status="offline" />
        </MemberListGroup>
      </MemberList>
    </div>
  );
}
