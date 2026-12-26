import { ServerTag } from '#components/server-tag';

export default function ServerTagColors() {
  return (
    <div className="flex w-fit gap-3 p-4">
      <ServerTag name="GAME" badge="leaf" badgeColors={['#ff1c90']} />
      <ServerTag name="GAME" badge="sword" badgeColors={['#8a43ff', '#bd95ff']} />
      <ServerTag name="GAME" badge="butterfly" badgeColors={['#32839a', '#71c2d9']} />
      <ServerTag name="GAME" badge="crown" badgeColors={['#222222', '#cccccc']} />
    </div>
  );
}
