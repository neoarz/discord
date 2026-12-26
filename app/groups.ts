import type { IconName } from '#components/icon';

export const toId = (title: string) => title.toLowerCase().replaceAll(' ', '-');

interface Group {
  readonly title: string;
  readonly icon: IconName;
  readonly description: string;
}

export interface Section {
  readonly title: string;
  readonly groups: readonly Group[];
}

/** The order of the sidebar. A group holds the components of the folder with its name, such as `components/data-display`. */
export const SECTIONS: readonly Section[] = [
  {
    title: 'Core Components',
    groups: [
      { title: 'Icons', icon: 'star', description: 'Icons and emoji for people, channels, files and payments.' },
      { title: 'Identity', icon: 'user-circle', description: 'How people, apps, roles and servers are shown.' },
      { title: 'Buttons', icon: 'circle-plus', description: 'Everything that starts an action.' },
      { title: 'Inputs', icon: 'keyboard', description: 'Fields for text, dates, keys and files.' },
      { title: 'Selection', icon: 'circle-check', description: 'Controls for choosing from options or setting a value.' },
      { title: 'Navigation', icon: 'compass', description: 'Ways to move between pages and tabs.' },
      { title: 'Data Display', icon: 'list-bullets', description: 'Containers and labels for content.' },
      { title: 'Feedback', icon: 'circle-information', description: 'Loading, progress, notices and empty pages.' },
      { title: 'Overlays', icon: 'window-top', description: 'Everything that opens above the page.' },
    ],
  },
  {
    title: 'Discord Interface',
    groups: [
      { title: 'App Window', icon: 'browser', description: 'The window around Discord: title bar, banners and quick switcher.' },
      { title: 'Servers', icon: 'server', description: 'The server list, server cards, events and Boosts.' },
      { title: 'Channels', icon: 'channel-list', description: 'Channel and member lists, direct messages and forums.' },
      { title: 'Messages', icon: 'chat', description: 'The message itself and everything around it in a chat.' },
      { title: 'Message Content', icon: 'embed', description: 'What a message can hold: text, embeds, polls and invites.' },
      { title: 'Media', icon: 'images', description: 'Files, pictures, sound and video in a message.' },
      { title: 'App Components', icon: 'apps', description: 'The building blocks apps use in their messages and forms.' },
      { title: 'Chat Box', icon: 'send-message', description: 'Writing a message, with its pickers and suggestions.' },
      { title: 'Voice', icon: 'voice-normal', description: 'Voice channels, calls and the soundboard.' },
      { title: 'Profiles', icon: 'id', description: 'User profiles, badges, roles and activity.' },
      { title: 'Settings', icon: 'settings', description: 'The settings windows and the parts of a settings page.' },
      { title: 'Shop', icon: 'shop', description: 'Products, games and the wishlist.' },
      { title: 'Quests', icon: 'quests', description: 'Quests, their progress and their rewards.' },
    ],
  },
];

export interface Meta {
  readonly description: string;
  readonly aliases?: readonly string[];
}

export interface CatalogEntry extends Meta {
  readonly name: string;
  readonly title: string;
}

export interface CatalogGroup extends Group {
  readonly entries: readonly CatalogEntry[];
}

export interface CatalogSection {
  readonly title: string;
  readonly groups: readonly CatalogGroup[];
}

const toTitle = (name: string) => name.split('-').map((word) => (word === 'gif' ? 'GIF' : word.charAt(0).toUpperCase() + word.slice(1))).join(' ');


export function toCatalog(metas: Readonly<Record<string, Meta>>): readonly CatalogSection[] {
  const components = Object.entries(metas).map(([path, meta]) => {
    const [group = '', name = ''] = path.split('/').slice(-3);
    return { group, entry: { ...meta, name, title: toTitle(name) } };
  });
  return SECTIONS.map(({ title, groups }) => ({
    title,
    groups: groups.map((group) => ({
      ...group,
      entries: components
        .filter((component) => component.group === toId(group.title))
        .map(({ entry }) => entry)
        .toSorted((a, b) => a.title.localeCompare(b.title)),
    })),
  }));
}
