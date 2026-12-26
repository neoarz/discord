import { Avatar } from '#components/avatar';
import { Icon } from '#components/icon';
import { ProgressCircle } from '#components/progress-circle';

export default function ProgressCircleBasic() {
  return (
    <div className="w-[300px] py-4 flex items-center gap-6 px-4">
      <ProgressCircle label="Watched" value={25} />
      <ProgressCircle label="Watched" value={70} size={56}><Avatar src="/avatars/neo.webp" size={40} /></ProgressCircle>
      <ProgressCircle label="Done" value={100} strokeWidth={6} className="text-dc-text-feedback-positive"><Icon name="checkmark-large" size={20} /></ProgressCircle>
    </div>
  );
}
