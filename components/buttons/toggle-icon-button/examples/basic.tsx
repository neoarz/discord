import { ToggleIconButton } from '#components/toggle-icon-button';

export default function ToggleIconButtonBasic() {
  return (
    <div className="w-[240px] grid gap-4 p-6">
      <div className="flex items-center gap-3">
        <ToggleIconButton icon="list-bullets" label="List" />
        <ToggleIconButton icon="grid-square" label="Grid" defaultSelected />
        <ToggleIconButton icon="grid-square" label="Grid" defaultSelected disabled />
      </div>
      <div className="flex items-center gap-3">
        <ToggleIconButton variant="danger" icon="microphone" selectedIcon="microphone-slash" label="Mute" />
        <ToggleIconButton variant="danger" icon="microphone" selectedIcon="microphone-slash" label="Unmute" defaultSelected />
      </div>
      <div className="flex items-center gap-3">
        <ToggleIconButton variant="icon-only" icon="star-outline" selectedIcon="star" label="Favorite" />
        <ToggleIconButton variant="icon-only" icon="star-outline" selectedIcon="star" label="Unfavorite" defaultSelected />
        <ToggleIconButton size="sm" icon="bold" label="Bold" defaultSelected />
        <ToggleIconButton size="xs" icon="italic" label="Italic" defaultSelected />
      </div>
    </div>
  );
}
