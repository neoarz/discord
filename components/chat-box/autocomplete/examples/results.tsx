import { Autocomplete, AutocompleteCommandBrowser, AutocompleteGif, AutocompleteGifs, AutocompleteMessage, AutocompleteNitroOffer, AutocompleteOption, AutocompleteTitle } from '#components/autocomplete';

const GROUPS = [
  { user: { name: 'bored', avatar: '/avatars/bored.webp' }, commands: [{ name: 'remind', description: 'Reminds someone later' }], loading: true },
  { user: { name: 'Card Dealer', avatar: '/avatars/5.png' }, commands: [] },
];
const EMOJI = ['/images/emoji/duck.png', '/images/emoji/donut.png', '/images/emoji/snail.png'];

export default function AutocompleteResults() {
  return (
    <div className="grid w-[560px] gap-4 px-2 py-4">
      <Autocomplete label="GIFs">
        <AutocompleteTitle query={<strong>join</strong>}>/gif content</AutocompleteTitle>
        <AutocompleteGifs>
          <AutocompleteGif src="/images/gifs/join-vc.webp" alt="Join the voice channel" selected />
          <AutocompleteGif src="/images/gifs/join-us.webp" alt="Join us" />
          <AutocompleteGif src="/images/gifs/frog.webp" alt="A frog" />
          <AutocompleteGif src="/images/gifs/kitten.webp" alt="A kitten" />
        </AutocompleteGifs>
      </Autocomplete>
      <Autocomplete label="Emoji">
        <AutocompleteTitle query=":du">Emoji</AutocompleteTitle>
        <AutocompleteOption emoji="🦆" selected>:duck:</AutocompleteOption>
        <AutocompleteNitroOffer count={6} emoji={EMOJI} />
      </Autocomplete>
      <Autocomplete label="Options"><AutocompleteMessage /></Autocomplete>
      <AutocompleteCommandBrowser groups={GROUPS} className="h-[620px]" />
    </div>
  );
}
