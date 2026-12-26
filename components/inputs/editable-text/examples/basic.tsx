import { Button } from '#components/button';
import { EditableText } from '#components/editable-text';

export default function EditableTextBasic() {
  return (
    <div className="grid w-[320px] gap-5 p-6">
      <EditableText aria-label="Emoji name" defaultValue="game_night" />
      <EditableText aria-label="Emoji name" defaultValue="game_night" hovered trailing={<Button size="sm" icon="pencil" aria-label="Edit" />} />
      <EditableText aria-label="Note" placeholder="Click to add a note" multiline />
      <EditableText aria-label="Note" defaultValue={'Runs the game nights.\nLikes puzzles.'} multiline />
      <EditableText aria-label="Emoji name" defaultValue="game night!" aria-invalid />
      <EditableText aria-label="Emoji name" defaultValue="game_night" disabled />
    </div>
  );
}
