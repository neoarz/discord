You need React 19.

## Add the Package

```sh
bun add git+ssh://git@github.com/neoarz/discord.git#package
```

npm and pnpm work too.

## Add the Styles

Import them once, before your own CSS.

```tsx
import 'discord/styles.css';
```

### With Tailwind CSS

On Tailwind 4.1 or newer, add this to your CSS file instead. Don't use both.

```css
@import 'tailwindcss';
@import 'discord/tailwind.css';
```

## Use a Component

Put components inside an element with a [theme](/themes).

```tsx
import { Message } from 'discord/message';

export function Example() {
  return (
    <div data-discord-theme="dark">
      <Message
        user={{ name: 'neo', avatar: '/avatars/neo.webp' }}
        time="11:31 AM"
        content="hey, how do i get the event pings?"
      />
    </div>
  );
}
```

## Use a Picture

Badges, stickers and other artwork are included. Leave out the `.png`.

```tsx
import nitro from 'discord/assets/badges/nitro';
```

## Framework Setup

Next.js and Vite 8 work as they are. For the others, add this to `vite.config.ts`.

React Router and TanStack Start:

```ts
ssr: { noExternal: ['discord'] },
```

Vite 7 and older:

```ts
optimizeDeps: { exclude: ['discord'] },
```
