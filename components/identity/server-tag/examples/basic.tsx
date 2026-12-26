import { ServerTag } from '#components/server-tag';

export default function ServerTagBasic() {
  return (
    <div className="w-[300px] py-4 flex items-center gap-3 px-4">
      <ServerTag name="GAME" badge="leaf" />
      <ServerTag name="CO" badge="crown" />
      <ServerTag name="GAME" badge="leaf" muted />
      <ServerTag name="GAME" badge="leaf" size="md" />
    </div>
  );
}
