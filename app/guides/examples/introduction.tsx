import { ActionRow } from '#components/action-row';
import { Button } from '#components/button';
import { Embed } from '#components/embed';
import { EMOJI_PICKER_SECTIONS, EmojiPicker } from '#components/emoji-picker';
import { Message } from '#components/message';
import { Reactions } from '#components/reactions';
import { UserProfilePopout } from '#components/user-profile-popout';
import appCommandsImage from '#assets/badges/app-commands.png';
import nitroGoldImage from '#assets/badges/nitro-gold.png';

const neo = { name: 'neo', avatar: '/avatars/neo.png' };
const bored = { name: 'bored', avatar: '/avatars/bored.png', app: true };

const neoProfile = (
  <UserProfilePopout
    user={neo}
    username="neoarz"
    serverTag={{ name: 'levi', badge: 'leaf' }}
    colors={['#ffffff', '#5787ca']}
    badges={[{ label: 'Subscriber since 3/6/26', image: nitroGoldImage }]}
    about="climb the mountain not so the world can see you, but so you can see the world"
    roles={[{ name: 'Host', color: '#e74c3c' }]}
  />
);
const boredProfile = (
  <UserProfilePopout
    user={bored}
    username="bored#1335"
    customStatus={{ text: '🔗 bored.rest' }}
    badges={[{ label: 'Supports Commands', image: appCommandsImage }]}
    actions={<Button icon="plus-small" variant="primary" size="sm" fullWidth>Add App</Button>}
    commands={['repost', 'avatar']}
  />
);

export default function GuideIntroduction() {
  return (
    <div className="w-[520px] pb-4">
      <Message user={neo} profile={neoProfile} time="11:31 AM" content="when is game night?" />
      <Message
        user={bored}
        profile={boredProfile}
        time="11:32 AM"
        content="Tonight at 8! **Don't be late.**"
        context={{ type: 'reply', user: neo, profile: neoProfile, text: 'when is game night?' }}
      >
        <Embed
          color="#5865f2"
          title="Game Night"
          description="Bring a friend and something to eat."
          fields={[
            { name: 'Where', value: '<#Lounge:voice>', inline: true },
            { name: 'Going', value: '12 people', inline: true },
          ]}
        />
        <ActionRow>
          <Button variant="success" size="sm">Join</Button>
          <Button variant="secondary" size="sm">Maybe</Button>
        </ActionRow>
        <Reactions
          reactions={[{ emoji: '🎉', count: 4, selected: true }, { emoji: '🍕', count: 2 }, { emoji: '🎮', count: 7 }, { emoji: '🔥', count: 3 }, { emoji: '👀', count: 1 }]}
          picker={(add) => <EmojiPicker type="reaction" sections={EMOJI_PICKER_SECTIONS} onSelect={(_, value) => add(value)} />}
        />
      </Message>
    </div>
  );
}
