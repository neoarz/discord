Every example on this site can be saved as a PNG. The picture holds only the example, on Discord's background.

## Set Up the Repository

The screenshot command and the examples live in the source repository. To use them, clone the repository and install its dependencies and Chromium.

```sh
git clone git@github.com:neoarz/discord.git
cd discord
bun install
bunx playwright install chromium
```

Run the following commands from the repository root.

## Save an Example

Every example has a name, such as `message/reply`. It stands beside Example Code. The picture is saved in `shots`, here as `shots/message/reply-dark.png`.

```sh
bun run shoot message/reply --theme dark --scale 2
```

| Option | Description |
|---|---|
| `--theme` | `light`, `ash`, `dark` or `onyx` (defaults to `ash`) |
| `--scale` | Pixels per CSS pixel (defaults to `2`) |
| `--out` | The folder it is saved in (defaults to `shots`) |

## Make Your Own

Add a file to the `examples` folder of any component. Its name becomes the name of the example. The repository uses Tailwind CSS, so you can set the width with a class such as `w-[560px]`.

```tsx
import { Message } from '#components/message';

export default function MessageWelcome() {
  return (
    <div className="w-[560px] pb-4">
      <Message user={{ name: 'neo', avatar: '/avatars/neo.webp' }} time="11:31 AM" content="hello!" />
    </div>
  );
}
```

Save this as `components/messages/message/examples/welcome.tsx`, then run `bun run shoot message/welcome`.

To keep it for good, also add a heading such as `### welcome: Welcome Message` under Examples in the `docs.md` of the component. `bun run check` tells you when an example has none.

<Info>
The function is named after the component and the file, here `Message` and `welcome`. The width of the outer element is the width of the picture.
</Info>
