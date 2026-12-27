# Discord

This is a library which creates Discord as reusable React components which can be used to make sites, screenshots or any Discord UI in general. If any component or part of Discord is not here, feel free to make an issue!

See them all in the [docs](https://neoarz.github.io/discord/).

## Install

```sh
bun add git+ssh://git@github.com/neoarz/discord.git#package
```

## Use

```tsx
import 'discord/styles.css';
import { Message } from 'discord/message';

<div data-discord-theme="dark">
  <div className="bg-dc-background-base-lower">
    <Message user={{ name: 'neo', avatar: '/neo.png' }} time="11:31 AM" content="hello" />
  </div>
</div>
```

The theme sets the colors but draws no background, so the inner element does.

Themes are `light`, `ash`, `dark` and `onyx`. Using Tailwind? See the [installation guide](https://neoarz.github.io/discord/installation).

## Develop

```sh
bun install
bun run dev
```

`bun run preview` builds the site and serves it as fast as it is online.

Run `bun run check`, `lint` and `typecheck` before you push.

## License

The code of this repo is licensed under [MIT](LICENSE). Everything else the code uses is found in the [third party notices](THIRD_PARTY_NOTICES.md).
