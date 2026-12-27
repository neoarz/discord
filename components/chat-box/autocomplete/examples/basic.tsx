import { Autocomplete, AutocompleteDivider, AutocompleteOption, AutocompleteTitle } from '#components/autocomplete';
import { ChatBox } from '#components/chat-box';

export default function AutocompleteBasic() {
  return (
    <div className="w-[640px] py-4">
      <Autocomplete className="mx-2 mb-2" label="Members">
        <AutocompleteTitle>Members</AutocompleteTitle>
        <AutocompleteOption avatar="/avatars/neo.webp" status="online" description="neo" selected>neo</AutocompleteOption>
        <AutocompleteOption avatar="/avatars/1.png" status="idle" description="sam_plays">sam</AutocompleteOption>
        <AutocompleteOption avatar="/avatars/2.png" status="offline" description="alex">alex</AutocompleteOption>
        <AutocompleteDivider />
        <AutocompleteOption description="Notify everyone who has permission to view this channel.">@everyone</AutocompleteOption>
        <AutocompleteDivider />
        <AutocompleteOption roleColor="#e67e22" description="Notify users with this role who have permission to view this channel.">@Moderator</AutocompleteOption>
        <AutocompleteOption roleColor="#3498db" roleDot description="Notify users with this role who have permission to view this channel.">@Player</AutocompleteOption>
      </Autocomplete>
      <ChatBox defaultValue="@" />
    </div>
  );
}
