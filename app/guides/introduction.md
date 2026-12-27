These React components look the same as the ones in Discord's desktop app. The colors, sizes and fonts are read from Discord's own code. Use them to build a screenshot, a preview of your app, or any page that should look like Discord.

<Example name="guides/introduction" />

You put components such as messages, embeds and buttons together yourself. They draw the data you pass in. Some also remember which menu is open or which option you chose.

The browser loads Unicode [emoji](/components/emoji) from `cdn.jsdelivr.net` and custom emoji in Discord Markdown from `cdn.discordapp.com`. You can also supply your own image URLs.

- One package holds the components with Discord's fonts, icons and pictures
- `className` changes the look of a component, with or without Tailwind CSS
- Choose from four themes, light, ash, dark and onyx

Start with [Installation](/installation), then follow [Building a Message](/building-a-message).

## Core Components

The basic controls, used all over Discord.

<Groups section="Core Components" />

## Discord Interface

The parts that make up Discord itself.

<Groups section="Discord Interface" />
