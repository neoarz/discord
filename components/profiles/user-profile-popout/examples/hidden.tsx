import { UserProfilePopout } from '#components/user-profile-popout';

const alex = { name: 'alex', avatar: '/avatars/2.png' };

export default function UserProfilePopoutHidden() {
  return (
    <div className="w-[664px] py-4 flex flex-wrap justify-center items-start gap-8 px-4">
      <UserProfilePopout user={alex} username="alex" hidden="blocked" />
      <UserProfilePopout user={alex} username="alex" hidden="ignored" />
    </div>
  );
}
