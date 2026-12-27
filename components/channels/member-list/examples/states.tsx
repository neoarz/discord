import { MemberList, MemberListGroup, MemberListItem } from '#components/member-list';
import { ServerTag } from '#components/server-tag';
import catEarsImage from '#assets/decorations/cat-ears.png';
import catEarsMoving from '#assets/decorations/cat-ears-moving.webp';
import koiPondImage from '#assets/nameplates/koi-pond.png';
import koiPondMoving from '#assets/nameplates/koi-pond-moving.webp';

const neo = { name: 'neo', avatar: '/avatars/neo.webp' };
const sam = { name: 'sam', avatar: '/avatars/1.png', color: '#3bc487' };
const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function MemberListStates() {
  return (
    <div className="w-[265px]">
      <MemberList>
        <MemberListGroup name="Game Masters" count={1204} image="/images/servers/game-night.webp">
          <MemberListItem user={sam} selected status="dnd" activity="Spotify" activityIcon="music" />
          <MemberListItem user={neo} hovered><ServerTag name="GAME" badge="leaf" /></MemberListItem>
          <MemberListItem user={{ ...alex, name: 'alex with a very long name' }} owner boostingSince="Jan 12, 2024" activity="Lounge" activityIcon="voice-normal" />
        </MemberListGroup>
        <MemberListGroup name="Players" count={4}>
          <MemberListItem user={neo} typing nameplate={{ color: 'cobalt', image: koiPondImage, movingImage: koiPondMoving }} />
          <MemberListItem user={{ ...sam, decoration: catEarsImage, movingDecoration: catEarsMoving }} />
          <MemberListItem user={{ ...alex, color: ['#ff9966', '#c65bcf'] }} mobile />
          <MemberListItem user={{ ...sam, name: 'kim' }} owner lostPermission="kim can no longer see this channel." />
        </MemberListGroup>
        <MemberListGroup name="Apps" count={1}>
          <MemberListItem user={{ name: 'bored', avatar: '/avatars/bored.webp', app: 'verified' }} />
        </MemberListGroup>
      </MemberList>
    </div>
  );
}
