import { EMOJI_SECTIONS } from '../emoji/index.js';
// Discord's exceptions to name_tone1 (*) and name_light_skin_tone (~), from 13474.
const TONE_NAMES = {
    open_hands: 'open_hands*',
    raised_hands: 'raised_hands*',
    clap: 'clap*',
    thumbsup: 'thumbsup*,+1*,thumbup*',
    thumbsdown: 'thumbsdown*,_1*,thumbdown*',
    punch: 'punch*',
    fist: 'fist*',
    left_facing_fist: 'left_facing_fist*,left_fist*',
    right_facing_fist: 'right_facing_fist*,right_fist*',
    fingers_crossed: 'fingers_crossed*,hand_with_index_and_middle_fingers_crossed*',
    v: 'v*',
    metal: 'metal*,sign_of_the_horns*',
    ok_hand: 'ok_hand*',
    point_left: 'point_left*',
    point_right: 'point_right*',
    point_up_2: 'point_up_2*',
    point_down: 'point_down*',
    point_up: 'point_up*',
    raised_hand: 'raised_hand*',
    raised_back_of_hand: 'raised_back_of_hand*,back_of_hand*',
    hand_splayed: 'hand_splayed*,raised_hand_with_fingers_splayed*',
    vulcan: 'vulcan*,raised_hand_with_part_between_middle_and_ring_fingers*',
    wave: 'wave*',
    call_me: 'call_me*,call_me_hand*',
    muscle: 'muscle*',
    middle_finger: 'middle_finger*,reversed_hand_with_middle_finger_extended*',
    writing_hand: 'writing_hand*',
    pray: 'pray*',
    ear: 'ear*',
    nose: 'nose*',
    baby: 'baby*',
    girl: 'girl*',
    boy: 'boy*',
    woman: 'woman*',
    man: 'man*',
    person_curly_hair: 'person*_curly_hair,person~_curly_hair',
    person_red_hair: 'person*_red_hair,person~_red_hair',
    blond_haired_person: 'blond_haired_person*,person_with_blond_hair*',
    person_white_hair: 'person*_white_hair,person~_white_hair',
    person_bald: 'person*_bald,person~_bald',
    woman_beard: 'woman*_beard,woman~_beard',
    man_beard: 'man*_beard,man~_beard',
    older_woman: 'older_woman*,grandma*',
    older_man: 'older_man*',
    man_with_chinese_cap: 'man_with_chinese_cap*,man_with_gua_pi_mao*',
    person_wearing_turban: 'person_wearing_turban*,man_with_turban*',
    police_officer: 'police_officer*,cop*',
    construction_worker: 'construction_worker*',
    guard: 'guard*,guardsman*',
    detective: 'detective*,spy*,sleuth_or_spy*',
    person_with_veil: 'person_with_veil*',
    person_in_tuxedo: 'person_in_tuxedo*,tuxedo*',
    princess: 'princess*',
    prince: 'prince*',
    mrs_claus: 'mrs_claus*,mother_christmas*',
    santa: 'santa*',
    angel: 'angel*',
    pregnant_woman: 'pregnant_woman*,expecting_woman*',
    person_bowing: 'person_bowing*,bow*',
    person_tipping_hand: 'person_tipping_hand*,information_desk_person*',
    person_gesturing_no: 'person_gesturing_no*,no_good*',
    person_gesturing_ok: 'person_gesturing_ok*',
    person_raising_hand: 'person_raising_hand*,raising_hand*',
    person_facepalming: 'person_facepalming*,face_palm*,facepalm*',
    person_shrugging: 'person_shrugging*,shrug*',
    person_pouting: 'person_pouting*,person_with_pouting_face*',
    person_frowning: 'person_frowning*',
    person_getting_haircut: 'person_getting_haircut*,haircut*',
    person_getting_massage: 'person_getting_massage*,massage*',
    nail_care: 'nail_care*',
    selfie: 'selfie*',
    dancer: 'dancer*',
    man_dancing: 'man_dancing*,male_dancer*',
    people_with_bunny_ears_partying: 'people_with_bunny_ears*,people_with_bunny_ears~',
    women_with_bunny_ears_partying: 'women_with_bunny_ears*,women_with_bunny_ears~',
    men_with_bunny_ears_partying: 'men_with_bunny_ears*,men_with_bunny_ears~',
    levitate: 'levitate*,man_in_business_suit_levitating*,man_in_business_suit_levitating~',
    person_walking: 'person_walking*,walking*',
    person_running: 'person_running*,runner*',
    couple: 'woman_and_man_holding_hands*,woman_and_man_holding_hands~',
    two_women_holding_hands: 'women_holding_hands*,women_holding_hands~',
    two_men_holding_hands: 'men_holding_hands*,men_holding_hands~',
    couple_ww: 'couple_with_heart_woman_woman*,couple_with_heart_woman_woman~',
    couple_mm: 'couple_with_heart_man_man*,couple_with_heart_man_man~',
    couplekiss: 'kiss*,kiss~',
    kiss_ww: 'kiss_woman_woman*,kiss_woman_woman~',
    kiss_mm: 'kiss_man_man*,kiss_man_man~',
    person_lifting_weights: 'person_lifting_weights*,lifter*,weight_lifter*',
    person_doing_cartwheel: 'person_doing_cartwheel*,cartwheel*',
    person_bouncing_ball: 'person_bouncing_ball*,basketball_player*,person_with_ball*',
    person_playing_handball: 'person_playing_handball*,handball*',
    horse_racing: 'horse_racing*',
    person_surfing: 'person_surfing*,surfer*',
    person_swimming: 'person_swimming*,swimmer*',
    person_playing_water_polo: 'person_playing_water_polo*,water_polo*',
    person_rowing_boat: 'person_rowing_boat*,rowboat*',
    person_mountain_biking: 'person_mountain_biking*,mountain_bicyclist*',
    person_biking: 'person_biking*,bicyclist*',
    person_juggling: 'person_juggling*,juggling*,juggler*',
    bath: 'bath*',
    sleeping_accommodation: 'person_in_bed*,person_in_bed~',
};
const PAIRS = {
    handshake: ['handshake', '\u{1faf1}*\u{200d}\u{1faf2}*', false],
    people_with_bunny_ears_partying: ['people_with_bunny_ears', '\u{1f9d1}*\u{200d}\u{1f430}\u{200d}\u{1f9d1}*', false],
    women_with_bunny_ears_partying: ['women_with_bunny_ears', '\u{1f469}*\u{200d}\u{1f430}\u{200d}\u{1f469}*', false],
    men_with_bunny_ears_partying: ['men_with_bunny_ears', '\u{1f468}*\u{200d}\u{1f430}\u{200d}\u{1f468}*', false],
    people_holding_hands: ['people_holding_hands', '\u{1f9d1}*\u{200d}\u{1f91d}\u{200d}\u{1f9d1}*', true],
    couple: ['woman_and_man_holding_hands', '\u{1f469}*\u{200d}\u{1f91d}\u{200d}\u{1f468}*', false],
    two_women_holding_hands: ['women_holding_hands', '\u{1f469}*\u{200d}\u{1f91d}\u{200d}\u{1f469}*', false],
    two_men_holding_hands: ['men_holding_hands', '\u{1f468}*\u{200d}\u{1f91d}\u{200d}\u{1f468}*', false],
    couple_with_heart: ['couple_with_heart_person_person', '\u{1f9d1}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f9d1}*', false],
    couple_with_heart_woman_man: ['couple_with_heart_woman_man', '\u{1f469}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f468}*', true],
    couple_ww: ['couple_with_heart_woman_woman', '\u{1f469}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f469}*', true],
    couple_mm: ['couple_with_heart_man_man', '\u{1f468}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f468}*', true],
    couplekiss: ['kiss_person_person', '\u{1f9d1}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f48b}\u{200d}\u{1f9d1}*', false],
    kiss_woman_man: ['kiss_woman_man', '\u{1f469}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f48b}\u{200d}\u{1f468}*', true],
    kiss_ww: ['kiss_woman_woman', '\u{1f469}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f48b}\u{200d}\u{1f469}*', true],
    kiss_mm: ['kiss_man_man', '\u{1f468}*\u{200d}\u{2764}\u{fe0f}\u{200d}\u{1f48b}\u{200d}\u{1f468}*', true],
    people_wrestling: ['people_wrestling', '\u{1f9d1}*\u{200d}\u{1faef}\u{200d}\u{1f9d1}*', false],
    women_wrestling: ['women_wrestling', '\u{1f469}*\u{200d}\u{1faef}\u{200d}\u{1f469}*', false],
    men_wrestling: ['men_wrestling', '\u{1f468}*\u{200d}\u{1faef}\u{200d}\u{1f468}*', false],
};
const TONES = ['light', 'medium_light', 'medium', 'medium_dark', 'dark'].map((label, index) => ({
    symbol: String.fromCodePoint(0x1f3fb + index),
    short: `_tone${index + 1}`,
    long: `_${label}_skin_tone`,
    suffix: `::skin-tone-${index + 1}`,
}));
const byName = new Map();
const byValue = new Map();
function register(value, names) {
    for (const name of names)
        byName.set(name, value);
    if (names[0])
        byValue.set(value, names[0]);
}
for (const [index, tone] of TONES.entries())
    register(tone.symbol, [`skin-tone-${index + 1}`]);
for (const section of EMOJI_SECTIONS) {
    for (const { value, name, otherNames, skinTones } of section.emoji) {
        const names = [name, ...otherNames];
        register(value, names);
        if (!value.includes('\u200d'))
            byValue.set(value.replace('\ufe0f', ''), name);
        const pair = PAIRS[name];
        if (!skinTones && !pair)
            continue;
        const [first = '', ...rest] = value.split('\u200d');
        const aliases = (TONE_NAMES[name] ?? `${name}*,${name}~`).split(',');
        for (const tone of TONES) {
            const single = pair?.[2] ? pair[1].replaceAll('*', tone.symbol) : [first.replace('\ufe0f', '') + tone.symbol, ...rest].join('\u200d');
            register(single, aliases.map((alias) => alias.replace('*', tone.short).replace('~', tone.long)));
            if (!pair) {
                for (const key of names)
                    byName.set(key + tone.suffix, single);
                continue;
            }
            const [base, sequence] = pair;
            for (const other of TONES) {
                if (tone === other)
                    continue;
                register(sequence.replace('*', tone.symbol).replace('*', other.symbol), [base + tone.short + other.short, base + tone.long + other.long]);
            }
        }
    }
}
export function emojiValue(name) {
    return byName.get(name);
}
// A text-only sign becomes an image only in a run containing another emoji or a selector.
const EMOJI_RUN = /[\u{10000}-\u{10ffff}]|\u200d|[\u0300-\u036f\ufe20-\ufe2f\u20d0-\u20ff]|[\ufe0e-\ufe0f]|\u26a7|\p{Emoji_Presentation}/u;
const SEQUENCE = /(?:\p{RI}{2}|.)[\ufe0e\ufe0f]?[\p{EMod}\u0300-\u036f\ufe20-\ufe2f\u20d0-\u20ff]?(?:\u200d(?:\p{RI}{2}|[^\p{Cs}])[\ufe0e\ufe0f]?[\p{EMod}\u0300-\u036f\ufe20-\ufe2f\u20d0-\u20ff]?)*(?:[\u{e0061}-\u{e007a}]+\u{e007f})?/gsu;
export function splitEmoji(content) {
    if (!EMOJI_RUN.test(content))
        return [{ type: 'text', content }];
    const parts = [];
    let start = 0;
    for (const match of content.matchAll(SEQUENCE)) {
        const name = byValue.get(match[0]);
        if (!name)
            continue;
        if (match.index > start)
            parts.push({ type: 'text', content: content.slice(start, match.index) });
        parts.push({ type: 'emoji', value: match[0], name });
        start = match.index + match[0].length;
    }
    if (start < content.length)
        parts.push({ type: 'text', content: content.slice(start) });
    return parts;
}
