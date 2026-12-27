import { globSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { stickerFile } from '../components/chat-box/sticker-picker/sticker-picker-names';
import { openLottie } from './draw-lottie';

const FONTS = {
  'gg-sans-400': '66d715454104d24e',
  'gg-sans-400-italic': 'dd24010f3cf7def7',
  'gg-sans-500': 'b272b33815319bae',
  'gg-sans-500-italic': '6a1346ad3821ff3c',
  'gg-sans-600': '2df2c3ff74408972',
  'gg-sans-600-italic': 'd5d789aeb6282532',
  'gg-sans-700': '189422196a4f8b53',
  'gg-sans-700-italic': 'ce3b8055f5114434',
  'gg-sans-800': 'b2fdbe507d6ce9ef',
  'gg-sans-800-italic': '03dcf979852e8b8e',
  'noto-sans-400': 'f72b5ce64feb2086',
  'noto-sans-400-italic': '7a6a566c2e88a35d',
  'noto-sans-500': 'a4a3d323feb11add',
  'noto-sans-500-italic': '1a9d6f15e3bade15',
  'noto-sans-600': '36e7b68ea0c05ae7',
  'noto-sans-600-italic': '7b652d8bbf885aea',
  'noto-sans-700': 'cb2006dbced0e246',
  'noto-sans-700-italic': 'e52f0cba712e2fb4',
  'noto-sans-800': '772df2968ca0cf92',
  'noto-sans-800-italic': '19797abd0807f76b',
  'gg-mono-400': '249d0a057895c668',
  'gg-mono-700': '45efa6936fdfb918',
  'source-code-pro-400': '268aaee6b96a3789',
  'source-code-pro-700': 'c76eb070f0fcec44',
  'name-tempo': '27b34a77ba5d693e',
  'name-sakura': '33d4f12a85e1f736',
  'name-jellybean': 'e6f5f44abb520735',
  'name-modern': 'c560709c3470bb66',
  'name-medieval': '52b541f86401a5b6',
  'name-8bit': '69c735ca5c604de7',
  'name-vampyre': '8f20cb550d739cea',
  'name-monkey-bars': '45ef50dce38a931a',
  'name-mainframe': '4841dace333e9054',
  'name-headbang': 'c00df4f25667809b',
  'name-journal': 'aa59ae54ce7e540a',
};

const BADGES = {
  'account-age': 'c478f85138cb30158637442110ab33b7',
  'game-time': '7c57adf7939dd1132e02cb273ac07b96',
  'game-variety': '2ec2aa257c6fa9adb68c79b7b98b39a2',
  staff: '5e74e9b61934fc1f67c65515d1f7e60d',
  partner: '3f9748e53446a137a052f3454e2de41e',
  moderator: 'fee1624003e2fee35cb398e125dc479b',
  hypesquad: 'bf01d1073931f921909045f3a39fd264',
  bravery: '8a88d63823d8a71cd5e390baa45efa02',
  brilliance: '011940fd013da3f7fb926e4a1cd2e618',
  balance: '3aa41de486fa12454c3761e8e223442e',
  'bug-hunter-1': '2717692c7dca7289b35297368a940dd0',
  'bug-hunter-2': '848f79194d4be5ff5f81505cbd0ce1e6',
  'active-developer': '6bdc42827a38498929a4920da12695d9',
  'verified-developer': '6df5892e0f35b051f8b61eace34f4967',
  'early-supporter': '7060786766c9c840eb3019e725d2b358',
  nitro: '2ba85e8026a8614b640c2837bcdfe21b',
  'nitro-bronze': '4f33c4a9c64ce221936bd256c356f91f',
  'nitro-silver': '4514fab914bdbfb4ad2fa23df76121a6',
  'nitro-gold': '2895086c18d5531d499862e41d1155a6',
  'nitro-platinum': '0334688279c8359120922938dcb1d6f8',
  'nitro-diamond': '0d61871f72bb9a33a7ae568c1fb4f20a',
  'nitro-emerald': '11e2d339068b55d3a506cff34d3780f3',
  'nitro-ruby': 'cd5e2cfd9d7f27a8cdcd3e8a8d5dc9f4',
  'nitro-opal': '5b154df19c53dce2af92c9b61e6be5e2',
  'boost-1': '51040c70d4f20a921ad6674ff86fc95c',
  'boost-2': '0e4080d1d333bc7ad29ef6528b6f2fb7',
  'boost-3': '72bed924410c304dbe3d00a6e593ff59',
  'boost-4': 'df199d2050d3ed4ebf84d64ae83989f8',
  'boost-5': '996b3e870e8a22ce519b3a50e6bdd52f',
  'boost-6': '991c9f39ee33d7537d9f408c3e53141e',
  'boost-7': 'cb3ae83c15e970e8f3d410bc62cb8b99',
  'boost-8': '7142225d31238f6387d9f09efaa02759',
  'boost-9': 'ec92202290b48d0879b7413d2dde3bab',
  'legacy-username': '6de6d34650760ba5551a79732e98ed60',
  quest: '7d9ae358c8c5e118768335dbe68b4fb8',
  automod: 'f2459b691ac7453ed6039bbcfaccbfcd',
  'app-commands': '6f9e37f9029ff57aef81db857890005e',
  orbs: '83d8a1eb09a8d64e59233eec5d4d5c2d',
  streaming: '063ec3175b47664507d30feaf83dfa99',
  gifting: '7fe346cfc5da1340087d8759a9e7a395',
};

const APP_ICONS = {
  blurple: '5926a37cee0904ce',
  goth: 'e8396e79419904ca',
  wham: '2d62663c4b493f8e',
  charcoal: '28f89b5f78dd6f80',
  ceramic: '96f9a2942150ba17',
  pastel: '22bb7108ad1c466f',
  matey: '9af4b996c897420f',
  tactical: '9ad8ec824f71bd05',
  'sunset-ave': '5bf3279039efa66c',
  'galactic-chrome': '3a2d57c0bde9b218',
  holo: '181e40b5ea872cdb',
  sakura: '1e208c512641758d',
  'sherbet-dreamsicle': 'e14578cc054054c0',
  gaming: '5e5cc9b058e63987',
  mainframe: '82c7a89d15622af4',
  'prismatic-waves': '441d164362b711b1',
  uwu: 'e5f2a55421a6dc7e',
  fuming: '9b50f7ba00ee941f',
  d64: 'a629a2a3fe1ccbcc',
  'blurple-twilight': '685b2900a9423534',
  'in-rainbows': '10cd104567438715',
  'midnight-prism': '7ebbc1790864207a',
  'color-wave': '7ce5a942a5cc7cba',
};

const CONNECTIONS = {
  twitch: '45900de231038a6d',
  youtube: 'c569f6e10f1fa390',
  'battle-net': '0e1a419c00a471a2',
  bluesky: '85ceea3a6dd53364',
  'bungie-net': '9b762e8a42709cc4',
  'league-of-legends': 'fc30b78cd5e1db04',
  steam: 'b68f2f4df4af9085',
  reddit: 'afc3f4fa75178004',
  facebook: 'bda550439e2a1af0',
  twitter: '7520545bf8990675',
  x: '90d18081c2eb2ea3',
  spotify: '40518c6ced9fed93',
  xbox: '8cea2073e188eabe',
  'samsung-galaxy': 'd50e7459b395e5d0',
  github: '1cc92a6d139af44d',
  'playstation-network': 'ae74d3de4958bf78',
  'epic-games': 'e87d94bf0041b63e',
  'riot-games': 'fa9e14fc0fd3680f',
  roblox: '268c81933d752854',
  paypal: '81a39a4672d62d60',
  ebay: 'd0f7fa72a2ca6388',
  tiktok: 'b4002d11fb3b5c1c',
  instagram: 'ea0692691904fca9',
  letterboxd: '25342e5beabd69fd',
  mastodon: 'e28d029589a3f12c',
  crunchyroll: '4e56bb1ecb9b9dc3',
  domain: '8d54a5919eb645f9',
  'amazon-music': 'cda6fb74e92e32f1',
};

const PAYMENT_METHODS = {
  visa: '4c049942fdde71f8',
  mastercard: 'ba865ff6773d1876',
  amex: 'e415725e0e3a87fb',
  discover: '9a5413553cab204a',
  paypal: '0b87743361cfb797',
  venmo: '9bb2cc8906a18ba2',
  'venmo-light': '1566a4fd747aba18',
  'cash-app': '3de97fb87787f20b',
  'apple-pay': '824341c879ac6d59',
  'apple-pay-light': '24de41d4bd8ef584',
  'google-pay': '04e197da860c981f',
  'payment-request': 'a500e0b04a325513',
  klarna: 'eb22e43f6f710d3b',
  bancontact: 'ce90dd2b5978b623',
  eps: '3f80791089be55d4',
  gcash: '7e5579c4c73ca390',
  giropay: 'fcb798c4bf712284',
  gopay: '637bf6beddb5589b',
  grabpay: '224f56365db6763e',
  ideal: 'ac2dee95b30d4287',
  kakaopay: '2a5fa2783cb39764',
  momo: '0dbebb1dde8de002',
  paysafecard: '0b47f9360f12b1fa',
  przelewy24: '3d961164938e62d7',
  unknown: '22f7eeb9ea9904c1',
  back: 'fea1d83d02c90c67',
};

const CONTENT = 'https://cdn.discordapp.com/assets/content';

const SERVERS = {
  'game-night': 'https://discord.com/assets/af4a454ae5f11185.png',
  'art-club': 'https://discord.com/assets/078dd9c18a53308b.png',
  'movie-club': 'https://discord.com/assets/b3bf0f228e81646c.png',
  'book-club': `${CONTENT}/17ae2ee3b8476755370ca9fa4d776d0bb811e50962409a7ae2dedd1b96c95eab.png`,
  'chess-club': `${CONTENT}/a82a9daadc5c7842f183c0f61966b07d3aeeea478b7c8a4b8af48334eb1ce15f.png`,
  music: `${CONTENT}/e264a2b0b8d963edd255c223abf1c0554f00a2f3a38640e509a38bc03d73b606.png`,
};

const EMOJI = {
  banana: 'b5faf6e2a128b6095a769868d700f10e55c5db3fcca3c29a555bc8514fcd6eaa',
  capybara: '377e58c9356f0ba294b41aa722b33093952e438e21d5c4571e3ed239a61529fd',
  cassette: '63e156d9534821fc67f772dace48c7add4186191274c63bebbd0895ee9a1d4d5',
  cat: 'e92df3121365bb2c6554ea3a219542b6d485a8d508bd62f6b7d9314aade4500d',
  crane: '885205a22b61b7423bf5d9539a2499897b226a224577b6daa5918376d57c3289',
  disco: 'd6edacbdf55ab0dcfe31b314adacb43d2fc04830f49d995d1f8b48fb46549104',
  donut: '28f1a6c284fccda18aa7a5281e3024c576a39012b5e8c9d44d4862e4ff3bc4ec',
  duck: '5548a717f75e56c4efc11115ddab778b222576682a73b2835ff6549e461f619d',
  plant: '97c629a74c9d42f45a5e3b5f38cad7c76415bafebb327ee641972ea0c346d9ed',
  snail: '2ccab1029478c8ca37ea278aea6c260f89d0abfab3e3171c5dde1badb3cb61e3',
};

const GIFS = {
  asleep: `${CONTENT}/121d6de08fc140dee3a26ce9a84071f8a91cf69ee192b9c8e63e166cd3dbe2d5.png`,
  frog: `${CONTENT}/83819a7dc58e1fdda7cfc9250fe3f96857a0f9e4c23fc4d309b62cc3112fcfd0.png`,
  'join-us': `${CONTENT}/0e71940937f01e13ed03a2c250823785f702f82b119e8288df00f3d9435c521c.png`,
  'join-vc': `${CONTENT}/52f126d13dac88c11d03b94a15862ca22185af86b5a4cde9e2404c358886a640.png`,
  'minecraft-cat': `${CONTENT}/c27f2eda9ab6267b176885ff3f5d45cf4fde75d07c601ae526bc61ef844338c6.png`,
  swing: `${CONTENT}/1897a6a6bf837dec2b333d314a390390adc1829c1a4a920f066b6d0bc6c8d1c9.png`,
};

const MEDIA = {
  'book-cart': 'https://discord.com/assets/a0b7aa606b955b8c.jpg',
  candles: `${CONTENT}/b67b65e666d1350c52ff2abab5ac4eb205fa6545f63665aef16beeaa0efef060.webp`,
  city: `${CONTENT}/e321ddf99270fad41d4c5b21de89a82984d8469c892a3f9a924f5996764d33b4.png`,
  lagoon: `${CONTENT}/cc4247f477caba753bfda3b66dd480a417c59ccd741b3809fedbfc3c8bdd49fd.png`,
  'living-room': 'https://cdn.discordapp.com/banners/169256939211980800/2f3eafc1ae0b88f923326bff5749815b.png?size=1024',
  lounge: `${CONTENT}/57484075eadcb2b2e48de8d41457552634a2f8b7f280f903d9322804fbda494c.webp`,
  map: 'https://discord.com/assets/d4955aabdcb5bdee.png',
  party: 'https://discord.com/assets/74219c6bc2199cf6.jpg',
  plaza: `${CONTENT}/435961b527cedf836cfdfb34cf7c4c7353b248f93be15c30a9a3b778b7d20c76.png`,
  stars: `${CONTENT}/7dde187de68290a9dfe1ff7e2521ade9682c866b64ec57e8c1d3e9278ddd73d6.webp`,
};

const GAMES = 'https://cdn.discordapp.com/app-icons';

const GAME_ART = {
  'minecraft-poster': `${GAMES}/1402418491272986635/2975c144dc7e00ecf57018a4af98b1eb.png?size=512&keep_aspect_ratio=true`,
  'overwatch-poster': `${GAMES}/356875221078245376/843a3b07639f068fdacf40b9c3808c46.png?size=512&keep_aspect_ratio=true`,
  'trackmania-poster': `${GAMES}/1129504266848051290/942bed9b04cb6f238a6245b915799dff.png?size=512&keep_aspect_ratio=true`,
  'valorant-poster': `${GAMES}/700136079562375258/9c55c3dbef3b1621d17ee32dc7765dcc.png?size=512&keep_aspect_ratio=true`,
  fortnite: `${GAMES}/432980957394370572/c1864b38910c209afd5bf6423b672022.png?size=256`,
  'fortnite-art': `${GAMES}/432980957394370572/b82e4ce1bb3835f5adfd9a1e766844ae.png?size=1024`,
  minecraft: `${GAMES}/356875570916753438/166fbad351ecdd02d11a3b464748f66b.png?size=256`,
  'minecraft-cover': `${GAMES}/1402418491272986635/2975c144dc7e00ecf57018a4af98b1eb.png?size=512`,
  'league-of-legends-cover': `${GAMES}/401518684763586560/10a52002061ab2dc68975a0e58713187.png?size=512`,
  'roblox-cover': `${GAMES}/363445589247131668/82f092687242e81976b955927df9cd24.png?size=512`,
  'rocket-league': `${GAMES}/356877880938070016/a74899a5190c48a3e6ce9f8d2eaff348.png?size=256`,
  'rocket-league-art': `${GAMES}/356877880938070016/39a82b92cc95af7a11d024fec8540d28.png?size=1024`,
  'rocket-league-cover': `${GAMES}/356877880938070016/6d100462f957942928a22e6b2f6780f3.png?size=512`,
  'valorant-cover': `${GAMES}/700136079562375258/843079ce9ee0b8f67c198747cdbcb96a.png?size=512`,
};

const DECORATIONS = {
  angry: 'a_3c97a2d37f433a7913a1c7b7a735d000',
  'cat-ears': 'a_c3cffc19e9784f7d0b005eecdf1b566e',
  'fox-hat': 'a_7d305bca6cf371df98c059f9d2ef05e4',
  ghosts: 'a_b9a64088e30fd3a6f2456c2e0f44f173',
  headset: 'a_d3da36040163ee0f9176dfe7ced45cdc',
  hud: 'a_fed43ab12698df65902ba06727e20c0e',
};

const NAMEPLATES = ['angels', 'cat_beans', 'cityscape', 'koi_pond', 'twilight'];

const PROFILE_EFFECTS = {
  'boost-relic': '2023-11-7/boost-relic/reducedMotion',
  'fall-foliage': '2023-10-11/leaves/static',
  'magic-hearts': 'b17d139f2e9/magic-girl/reducedMotion',
  'mystic-vines': '2e46d5d2d9e/vines/static',
  'spring-bloom': '2024-03-11/spring-bloom/static',
};

/** Discord moves its stickers. The picture is taken at 0.4 of the way, or here where that moment shows too little. */
const STICKER_TIMES: Readonly<Record<string, number>> = {
  'chaos-cat/evil': 0.1,
  'chaos-cat/kick': 0,
  'chaos-cat/screaming': 0,
  'doggo-replies/regret': 0.8,
  'doggo-replies/see-ya': 0,
  'mallow-the-rascal/clumsy': 0.1,
  'mallow-the-rascal/relax': 0,
  'mallow-the-rascal/run': 0,
  'phibi-the-scholar/peek': 0,
  'phibi-the-scholar/wave': 0,
  'robo-nelly/scared': 0.7,
  'robo-nelly/wave': 0,
};
const STICKER_TIME = 0.4;
const STICKER_SIZE = 320;
const LOTTIE_FORMAT = 3;

const DOCS_ICONS = 'https://d3gk2c5xim1je2.cloudfront.net/fontawesome/v7.2.0';

const DOCS = {
  'arrow-left-from-line': 'regular/arrow-left-from-line',
  'arrow-right-to-line': 'regular/arrow-right-to-line',
  book: 'regular/book',
  code: 'regular/code',
  'ellipsis-vertical': 'solid/ellipsis-vertical',
  gear: 'solid/gear',
  github: 'brands/github',
  list: 'regular/list',
  'magnifying-glass': 'solid/magnifying-glass',
};

const GIFT_BOX = `${CONTENT}/c1363a4c21c7694c37c11fd80a6b2a78caa1632059dbbadb88c08e1fc5501fbc.lottiejson`;

// Not here, as neither has a public address: `assets/discord-macos.png`, the icon of the Mac app, and `public/images/emoji/owl.webp`, a server emoji.
const FILES: Readonly<Record<string, string>> = {
  ...Object.fromEntries(Object.entries(FONTS).map(([name, hash]) => [`assets/fonts/${name}.woff2`, `https://discord.com/assets/${hash}.woff2`])),
  ...Object.fromEntries(Object.entries(BADGES).map(([name, hash]) => [`assets/badges/${name}.png`, `https://cdn.discordapp.com/badge-icons/${hash}.png`])),
  ...Object.fromEntries(Object.entries(DOCS).map(([name, file]) => [`public/images/docs/${name}.svg`, `${DOCS_ICONS}/${file}.svg`])),
  'public/images/docs/favicon.png': 'https://raw.githubusercontent.com/discord/discord-api-docs/main/favicon.png',
  'public/fonts/ginto-nord-800.woff2': 'https://discord.com/assets/097b737553f77c92.woff2',
  // Microsoft's open font with the shapes and widths of Segoe UI, for the notification of Windows.
  'assets/fonts/selawik-400.woff2': 'https://cdn.jsdelivr.net/npm/@fontsource/selawik@6.0.0/files/selawik-latin-400-normal.woff2',
  'assets/fonts/selawik-600.woff2': 'https://cdn.jsdelivr.net/npm/@fontsource/selawik@6.0.0/files/selawik-latin-600-normal.woff2',
  'public/fonts/paper-mono.woff2': 'https://docs.discord.com/_mintlify/assets/fonts/PaperMono-Variable.woff2',
  ...Object.fromEntries(Object.entries(APP_ICONS).map(([name, hash]) => [`assets/app-icons/${name}.webp`, `https://discord.com/assets/${hash}.webp`])),
  ...Object.fromEntries(Object.entries(CONNECTIONS).map(([name, hash]) => [`assets/connections/${name}.png`, `https://discord.com/assets/${hash}.png`])),
  ...Object.fromEntries(Object.entries(PAYMENT_METHODS).map(([name, hash]) => [`assets/payment-methods/${name}.svg`, `https://discord.com/assets/${hash}.svg`])),
  'assets/server-card.svg': 'https://discord.com/assets/b00e3f0a7090b61f.svg',
  'assets/server-card-light.svg': 'https://discord.com/assets/90bd7fcad4aab8ed.svg',
  'assets/student-hub.svg': 'https://discord.com/assets/c47298d5d6eac3b2.svg',
  ...Object.fromEntries(Object.entries(SERVERS).map(([name, url]) => [`public/images/servers/${name}.webp`, url])),
  ...Object.fromEntries(Object.entries(EMOJI).map(([name, hash]) => [`public/images/emoji/${name}.png`, `${CONTENT}/${hash}.png`])),
  ...Object.fromEntries(Object.entries(GIFS).map(([name, url]) => [`public/images/gifs/${name}.webp`, url])),
  ...Object.fromEntries(Object.entries(MEDIA).map(([name, url]) => [`public/images/media/${name}.webp`, url])),
  ...Object.fromEntries(Object.entries(GAME_ART).map(([name, url]) => [`public/images/games/${name}.webp`, url])),
  ...Object.fromEntries(Object.entries(DECORATIONS).map(([name, hash]) => [`assets/decorations/${name}.png`, `https://cdn.discordapp.com/avatar-decoration-presets/${hash}.png?size=240&passthrough=false`])),
  ...Object.fromEntries(NAMEPLATES.map((name) => [`assets/nameplates/${name.replace('_', '-')}.png`, `https://cdn.discordapp.com/assets/collectibles/nameplates/nameplates/${name}/static.png`])),
  ...Object.fromEntries(Object.entries(PROFILE_EFFECTS).map(([name, file]) => [`assets/profile-effects/${name}.png`, `https://cdn.discordapp.com/assets/profile_effects/effects/${file}.png`])),
  'assets/unknown-game.svg': 'https://discord.com/assets/58188da2d047938e.svg',
  'assets/stream-started.svg': `${CONTENT}/aae89003d59a1869c482689e003df70cfe75daa25051f38cd884b9c93d44ac63.svg`,
  'assets/profile-preview.svg': 'https://discord.com/assets/d720df17e0798bd9.svg',
  'assets/automod.png': 'https://discord.com/assets/32336875baac6ac1.png',
  'assets/automod-hover.gif': 'https://discord.com/assets/d9bd8932f55dc4ba.gif',
  'assets/nitro-trial.svg': `${CONTENT}/60fb932c6ca2a353188680784e8689fa8384d04e7b7abbb8660c25dbb70afb9c.svg`,
  'assets/server-start/invite.svg': 'https://discord.com/assets/ea08bfae3e0ab96d.svg',
  'assets/server-start/personalize.svg': 'https://discord.com/assets/428a003b3c729aa6.svg',
  'assets/server-start/message.svg': 'https://discord.com/assets/2ed198e767bd5423.svg',
  'assets/server-start/download.svg': 'https://discord.com/assets/eea7561d0cfcff41.svg',
  'assets/server-start/app.svg': 'https://discord.com/assets/261f952bf028fa34.svg',
  'assets/server-start/boost.svg': `${CONTENT}/bc3217e772906510d881b75ebefea754b9c3ba903ddf6f994e46e5c5a85770a3.svg`,
  'assets/welcome-card.svg': 'https://discord.com/assets/2f7179a17c81ca41.svg',
  'assets/file-upload.svg': 'https://discord.com/assets/27c3681a77f271c6.svg',
  'assets/account-limited.svg': `${CONTENT}/9d1441338ce9090a7c1e9fab8fe34e58daa2ab7df4ac84fa280c308869d8f27b.svg`,
  'assets/upload-area/sparkle.png': 'https://discord.com/assets/fe36493b90ca212f.png',
  'assets/upload-area/pop.png': 'https://discord.com/assets/9e77accd9b306314.png',
  'assets/upload-area/light.png': 'https://discord.com/assets/d06f48f14653e6c8.png',
  'assets/upload-area/cross.png': 'https://discord.com/assets/dd2ccc47416b2b19.png',
  'assets/sticker-mask.svg': 'https://discord.com/assets/34378a8df8efb149.svg',
  'assets/image-error.svg': `${CONTENT}/9704f78db46554d26701d9fdb7e758c796cea63014fb2633f39bec487a3322b6.svg`,
  'assets/audio-file.svg': 'https://discord.com/assets/a6db1d05d35f13d0.svg',
  'assets/image-upload.svg': 'https://discord.com/assets/6ca913b246a05ffc.svg',
  'assets/image-upload-light.svg': 'https://discord.com/assets/8f18dfd4baacebf4.svg',
  'assets/calendar-arrow.svg': 'https://discord.com/assets/a46a54146b77fab4.svg',
  'assets/calendar-arrow-light.svg': 'https://discord.com/assets/f7d0845b63d81c46.svg',
  'assets/emoji-button.png': 'https://discord.com/assets/1b05b930a77fbff9.png',
  'assets/emoji-button-mask.png': 'https://discord.com/assets/decf85f79e02d276.png',
  'assets/stream-preview.svg': `${CONTENT}/7f91e02f291cb7fc2672f07bee633c6d72c06a898cd751e57448b3609e91fa8c.svg`,
  'assets/stream-ended.svg': 'https://discord.com/assets/422703837071ae97.svg',
  'assets/stream-hidden.svg': 'https://discord.com/assets/4e2cd55089053b35.svg',
  'assets/camera-failed.svg': 'https://discord.com/assets/411e01be602621ba.svg',
  'assets/quest-confetti.svg': 'https://discord.com/assets/b909790cf1d80597.svg',
  'assets/missing-quest.svg': `${CONTENT}/004bd47bdc12e7d4a4743686daaf76f4c4e39fc2778f61d52ffdaf12ad86e4e6.svg`,
  'assets/safety-shield.svg': `${CONTENT}/8bebc44873d2e7c35f88dbb91386484816332e49b46e9379ef31b1fd9d01e85c.svg`,
  'assets/crashed.svg': `${CONTENT}/25ad255d2f59df1823aa4ce609aafdb973421d70df2a3755c2a81d27bd608938.svg`,
  'assets/voice-avatar-mask.svg': 'https://discord.com/assets/1f9b76e0279b91a4.svg',
  'assets/group-default.png': 'https://discord.com/assets/b8c21efe7946ee22.png',
  'assets/app-loader.png': 'https://discord.com/assets/209a4acf5023c4c3.png',
  'assets/app-loader-light.png': 'https://discord.com/assets/6f7ec9558f0b4ff5.png',
  'assets/quick-switcher-arrow.svg': 'https://discord.com/assets/a8546d03debd645f.svg',
  'assets/quick-switcher-arrow-1.svg': 'https://discord.com/assets/43a0c71f5cc76261.svg',
  'assets/quick-switcher-arrow-2.svg': 'https://discord.com/assets/6c67a101e81dc0ad.svg',
  'assets/no-bans.svg': 'https://discord.com/assets/626d8d0fc1024e29.svg',
  'assets/no-bans-light.svg': 'https://discord.com/assets/b0363003f5348212.svg',
};

async function download(url: string): Promise<Response> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response;
}

async function save(file: string, content: Buffer | string): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

interface StickerPack {
  readonly name: string;
  readonly stickers: readonly { readonly id: string; readonly name: string; readonly format_type: number }[];
}

const STICKER_LIST = 'components/chat-box/sticker-picker/sticker-picker-images.ts';

/** Bundlers only include pictures that are imported by name. */
function listStickers(names: readonly string[]): string {
  return `// Written by \`bun run assets\`.
${names.map((name, index) => `import sticker${index} from '#assets/stickers/${name}.png';`).join('\n')}

export const STICKER_IMAGES: Readonly<Record<string, string>> = {
${names.map((name, index) => `  '${name}': sticker${index},`).join('\n')}
};
`;
}

async function saveStickers(): Promise<number> {
  const { sticker_packs: packs }: { sticker_packs: readonly StickerPack[] } = await (await download('https://discord.com/api/v10/sticker-packs')).json();
  const stickers = packs.flatMap((pack) => pack.stickers.map((sticker) => ({ ...sticker, file: `assets/stickers/${stickerFile(pack.name, sticker.name)}.png` })));
  await inParallel(stickers, async ({ id, file, format_type: format }) => {
    const name = file.replace(/^assets\/stickers\/|\.png$/g, '');
    if (MOVING_STICKERS.has(name)) await save(`public/images/stickers/${name}.webp`, format === LOTTIE_FORMAT ? await drawMoving(await (await download(`https://discord.com/stickers/${id}.json`)).json(), STICKER_SIZE, STICKER_FPS) : await downloadMoving({ url: `https://media.discordapp.net/stickers/${id}.png?size=${STICKER_SIZE}&passthrough=true`, width: STICKER_SIZE, fps: STICKER_FPS }));
    if (format !== LOTTIE_FORMAT) return save(file, await downloadBytes(`https://media.discordapp.net/stickers/${id}.png?size=${STICKER_SIZE}&passthrough=false`));
    const animation = await (await download(`https://discord.com/stickers/${id}.json`)).json();
    const time = STICKER_TIMES[name] ?? STICKER_TIME;
    return save(file, await lottie.toPng(animation, time, STICKER_SIZE));
  });
  await writeFile(STICKER_LIST, listStickers(stickers.map(({ file }) => file.replace(/^assets\/stickers\/|\.png$/g, '')).toSorted()));
  return stickers.length;
}

async function downloadBytes(url: string): Promise<Buffer> {
  return Buffer.from(await (await download(url)).arrayBuffer());
}

interface Moving {
  readonly url: string;
  readonly width: number;
  readonly fps: number;
}

/** What moves in Discord. Browsers differ in which see-through video they can play, but all of them play a moving WebP. */
const MOVING: Readonly<Record<string, Moving>> = {
  'assets/app-loader-moving.webp': { url: 'https://discord.com/assets/7ba7fcf2c4710bb7.webm', width: 400, fps: 60 },
  'assets/app-loader-moving-light.webp': { url: 'https://discord.com/assets/46b40a1f870acc70.webm', width: 400, fps: 60 },
  'assets/orbs.webp': { url: `${CONTENT}/fb761d9c206f93cd8c4e7301798abe3f623039a4054f2e7accd019e1bb059fc8.webm`, width: 240, fps: 24 },
  'public/images/gifs/kitten.webp': { url: 'https://media.giphy.com/media/1TOSaJsWtnhe0/giphy.gif', width: 400, fps: 20 },
  ...Object.fromEntries(Object.entries(DECORATIONS).map(([name, hash]) => [`assets/decorations/${name}-moving.webp`, { url: `https://cdn.discordapp.com/avatar-decoration-presets/${hash}.png?size=240&passthrough=true`, width: 160, fps: 15 }])),
  ...Object.fromEntries(NAMEPLATES.map((name) => [`assets/nameplates/${name.replace('_', '-')}-moving.webp`, { url: `https://cdn.discordapp.com/assets/collectibles/nameplates/nameplates/${name}/asset.webm`, width: 448, fps: 12 }])),
};

/** The stickers of the examples. All of them would be too large for the package. */
const MOVING_STICKERS: ReadonlySet<string> = new Set(['melty-chihuahua/hello', 'robo-nelly/wave', 'wumpus-beyond/curious', 'wumpus-beyond/love', 'wumpus-beyond/smile', 'wumpus-beyond/wave']);
const STICKER_FPS = 20;

/** Discord ships this one as data in its code. It plays once. */
const QUEST_COMPLETION = 'https://discord.com/assets/b1477970fa8aad68.js';

async function inTemporaryFolder<Result>(run: (folder: string) => Promise<Result>): Promise<Result> {
  const folder = await mkdtemp(path.join(tmpdir(), 'discord-assets-'));
  try {
    return await run(folder);
  } finally {
    await rm(folder, { recursive: true });
  }
}

/** Joins the PNG files of a folder. A `loop` of 0 never ends. */
async function toMovingWebp(folder: string, fps: number, loop = 0): Promise<Buffer> {
  const file = path.join(folder, 'moving.webp');
  // A WebP counts in whole milliseconds, so the rest goes to the next picture.
  const at = (index: number) => Math.round((index * 1000) / fps);
  const frames = globSync(`${folder}/*.png`).toSorted().flatMap((frame, index) => ['-d', String(at(index + 1) - at(index)), frame]);
  await Bun.$`img2webp -loop ${loop} -lossy -q 75 -m 4 ${frames} -o ${file}`.quiet();
  return await readFile(file);
}

/** Needs `ffmpeg` and `img2webp`, from `brew install ffmpeg webp`. */
const downloadMoving = ({ url, width, fps }: Moving) => inTemporaryFolder(async (folder) => {
  const source = path.join(folder, 'source');
  await writeFile(source, await downloadBytes(url));
  // Only this decoder knows see-through videos.
  const decoder = url.endsWith('.webm') ? ['-c:v', 'libvpx-vp9'] : [];
  await Bun.$`ffmpeg -v error ${decoder} -i ${source} -vf ${`fps=${fps},scale=${width}:-2:flags=lanczos`} ${folder}/%03d.png`;
  return toMovingWebp(folder, fps);
});

const drawMoving = (animation: unknown, size: number, fps: number, loop?: number) => inTemporaryFolder(async (folder) => {
  const frames = await lottie.toFrames(animation, size, fps);
  await Promise.all(frames.map((frame, index) => writeFile(path.join(folder, `${String(index).padStart(3, '0')}.png`), frame)));
  return toMovingWebp(folder, fps, loop);
});

async function drawQuestCompletion(): Promise<Buffer> {
  const [, json] = /JSON\.parse\('(.+?)'\)/s.exec(await (await download(QUEST_COMPLETION)).text()) ?? [];
  if (!json) throw new Error('The quest animation is not in its file any more');
  return drawMoving(JSON.parse(json), 400, 60, 1);
}

const PHOTO_WIDTH = 1200;

/** The pictures of the examples are far larger than they are shown. Needs `cwebp`, from `brew install webp`. */
const downloadPhoto = (url: string) => inTemporaryFolder(async (folder) => {
  const file = path.join(folder, 'photo');
  await writeFile(file, await downloadBytes(url));
  return Buffer.from(await Bun.$`cwebp -quiet -q 86 -m 6 -resize ${PHOTO_WIDTH} 0 -resize_mode down_only ${file} -o -`.arrayBuffer());
});

async function inParallel<Item>(items: readonly Item[], run: (item: Item) => Promise<void>): Promise<void> {
  const waiting = [...items];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let item = waiting.shift(); item !== undefined; item = waiting.shift()) await run(item);
  }));
}

const lottie = await openLottie();
await save('assets/gift-box.svg', await lottie.toSvg(await (await download(GIFT_BOX)).json()));
const [stickerCount] = await Promise.all([
  saveStickers(),
  inParallel(Object.entries(FILES), async ([file, url]) => save(file, await (file.startsWith('public/images/') && file.endsWith('.webp') ? downloadPhoto(url) : downloadBytes(url)))),
  inParallel(Object.entries(MOVING), async ([file, moving]) => save(file, await downloadMoving(moving))),
  drawQuestCompletion().then((picture) => save('assets/quest-completion.webp', picture)),
]);
await lottie.close();
console.log(`Saved ${Object.keys(FILES).length + Object.keys(MOVING).length + MOVING_STICKERS.size + stickerCount + 2} files`);
