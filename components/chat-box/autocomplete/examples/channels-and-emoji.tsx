import { Autocomplete, AutocompleteLoading, AutocompleteOption, AutocompleteTitle } from '#components/autocomplete';

export default function AutocompleteChannelsAndEmoji() {
  return (
    <div className="w-[560px] py-4 grid gap-4 px-2">
      <Autocomplete label="Channels">
        <AutocompleteTitle query="#ga">Text channels</AutocompleteTitle>
        <AutocompleteOption channelType="text" description="Lobby" selected>game-night</AutocompleteOption>
        <AutocompleteOption channelType="forum" description="Lobby">game-ideas</AutocompleteOption>
      </Autocomplete>
      <Autocomplete label="Voice channels">
        <AutocompleteTitle query="#!ga">Voice channels</AutocompleteTitle>
        <AutocompleteOption channelType="voice" description="Voice">Game Room</AutocompleteOption>
      </Autocomplete>
      <Autocomplete label="Emoji">
        <AutocompleteTitle query=":di">Emoji</AutocompleteTitle>
        <AutocompleteOption emoji="🎲" selected>:game_die:</AutocompleteOption>
        <AutocompleteOption emoji="🪩">:mirror_ball:</AutocompleteOption>
        <AutocompleteOption emoji="💎" description="Game Night">:diamond:</AutocompleteOption>
      </Autocomplete>
      <Autocomplete label="Options"><AutocompleteTitle>Options</AutocompleteTitle><AutocompleteLoading /></Autocomplete>
    </div>
  );
}
