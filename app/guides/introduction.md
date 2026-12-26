Discord UI is a set of React components that look the same as the ones in Discord's desktop app. The colors, sizes and fonts are read from Discord's own code. Use it to build a screenshot, a preview of your app, or any page that should look like Discord.

<Example name="guides/introduction" />

Every component is a single piece. A message, an embed and a button are three components, and you put them together yourself. They talk to no server and draw what you pass in. Some also keep a click, such as an opened menu or a chosen option, until you pass the value yourself.

- One package holds the components with Discord's fonts, icons and pictures
- `className` changes the look of a component, with or without Tailwind CSS
- All four themes are included: light, ash, dark and onyx

Start with [Installation](/installation), then follow [Building a Message](/building-a-message).

## Core Components

The basic controls, used all over Discord.

<Groups section="Core Components" />

## Discord Interface

The parts that make up Discord itself.

<Groups section="Discord Interface" />
