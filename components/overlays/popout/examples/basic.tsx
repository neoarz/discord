import { AvatarPile } from '#components/avatar-pile';
import { Button } from '#components/button';
import { Popout, POPOUT_CLASS } from '#components/popout';

const users = [
  { name: 'neo', avatar: '/avatars/neo.webp' },
  { name: 'sam', avatar: '/avatars/1.png' },
  { name: 'alex', avatar: '/avatars/2.png' },
];

export default function PopoutBasic() {
  return (
    <div className="w-[360px] py-4 h-[190px] px-4">
      <Popout
        side="bottom"
        open
        content={
          <div className={`${POPOUT_CLASS} grid w-60 gap-3 p-4`}>
            <span className="text-[16px]/[20px] font-semibold text-dc-text-strong">In this channel</span>
            <AvatarPile users={users} count={8} max={4} size={32} />
          </div>
        }
      >
        <Button variant="secondary" size="sm">Who is here?</Button>
      </Popout>
    </div>
  );
}
