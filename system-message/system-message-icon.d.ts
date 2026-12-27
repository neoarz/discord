declare const ICONS: {
    readonly pin: {
        readonly name: "pin";
        readonly size: 18;
    };
    readonly thread: {
        readonly name: "thread";
        readonly size: 18;
    };
    readonly boost: {
        readonly name: "boost-gem";
        readonly size: 16;
        readonly className: "text-[#ff73fa]";
    };
    readonly edit: {
        readonly name: "pencil";
        readonly size: 16;
    };
    readonly friend: {
        readonly name: "user-check";
        readonly size: 18;
        readonly className: "text-dc-status-positive";
    };
    readonly sync: {
        readonly name: "refresh";
        readonly size: 18;
        readonly className: "text-dc-status-positive";
    };
    readonly voice: {
        readonly name: "voice-normal";
        readonly size: 24;
        readonly className: "text-dc-status-positive";
    };
    readonly 'stream-ended': {
        readonly name: "screen-x";
        readonly size: 20;
    };
    readonly stage: {
        readonly name: "stage";
        readonly size: 24;
        readonly className: "text-dc-text-muted";
    };
    readonly 'stage-start': {
        readonly name: "stage";
        readonly size: 24;
        readonly className: "text-[#008545]";
    };
    readonly hand: {
        readonly name: "hand-request-speak";
        readonly size: 24;
        readonly className: "text-dc-text-muted";
    };
    readonly speaker: {
        readonly name: "microphone-arrow-right";
        readonly size: 24;
        readonly className: "text-dc-text-muted";
    };
    readonly poll: {
        readonly name: "polls";
        readonly size: 16;
        readonly className: "text-dc-interactive-icon";
    };
    readonly warning: {
        readonly name: "circle-error";
        readonly size: 16;
        readonly className: "text-dc-text-feedback-warning";
    };
    readonly subscription: {
        readonly name: "ticket";
        readonly size: 16;
    };
    readonly leaderboard: {
        readonly name: "trophy";
        readonly size: 18;
        readonly className: "text-dc-icon-muted";
    };
    readonly music: {
        readonly name: "music";
        readonly size: 16;
        readonly className: "text-dc-interactive-icon";
    };
    readonly whiteboard: {
        readonly name: "paintbrush-thin";
        readonly size: 16;
        readonly className: "text-dc-interactive-icon";
    };
    readonly game: {
        readonly name: "game-controller";
        readonly size: 18;
        readonly className: "text-dc-interactive-icon";
    };
    readonly nitro: {
        readonly name: "nitro-wheel";
        readonly size: 24;
        readonly className: "text-dc-icon-strong";
    };
    readonly ban: {
        readonly name: "hammer";
        readonly size: 20;
    };
    readonly kick: {
        readonly name: "user-minus";
        readonly size: 20;
    };
    readonly timeout: {
        readonly name: "clock-warning";
        readonly size: 20;
    };
    readonly delete: {
        readonly name: "trash";
        readonly size: 20;
    };
    readonly resolved: {
        readonly name: "checkmark-small";
        readonly size: 20;
    };
};
declare const PICTURES: {
    readonly join: {
        readonly viewBox: "0 0 18 18";
        readonly fill: "#3ba55c";
        readonly path: "m0 8h14.2l-3.6-3.6 1.4-1.4 6 6-6 6-1.4-1.4 3.6-3.6h-14.2";
    };
    readonly leave: {
        readonly viewBox: "0 0 18 18";
        readonly fill: "#ed4245";
        readonly path: "m3.8 8 3.6-3.6-1.4-1.4-6 6 6 6 1.4-1.4-3.6-3.6h14.2v-2";
    };
    readonly call: {
        readonly viewBox: "0 0 18 18";
        readonly fill: "#3ba55c";
        readonly path: "M17.7163041 15.36645368c-.0190957.02699568-1.9039523 2.6680735-2.9957762 2.63320406-3.0676659-.09785935-6.6733809-3.07188394-9.15694343-5.548738C3.08002193 9.9740657.09772497 6.3791404 0 3.3061316v-.024746C0 2.2060575 2.61386252.3152347 2.64082114.2972376c.7110335-.4971705 1.4917101-.3149497 1.80959713.1372281.19320342.2744561 2.19712724 3.2811005 2.42290565 3.6489167.09884826.1608492.14714912.3554431.14714912.5702838 0 .2744561-.07975258.5770327-.23701117.8751101-.1527655.2902036-.65262318 1.1664385-.89862055 1.594995.2673396.3768148.94804468 1.26429792 2.351016 2.66357424 1.39173858 1.39027775 2.28923588 2.07641807 2.67002628 2.34187563.4302146-.2452108 1.3086162-.74238132 1.5972981-.89423205.5447887-.28682915 1.0907006-.31944893 1.4568885-.08661115.3459689.2182151 3.3383754 2.21027167 3.6225641 2.41611376.2695862.19234426.4144887.5399137.4144887.91672846 0 .2969525-.089862.61190215-.2808189.88523346";
    };
    readonly 'missed-call': {
        readonly viewBox: "0 0 18 18";
        readonly fill: "#99aab5";
        readonly path: "m3.2765961.00034226c3.0676659.09785934 6.6733809 3.07188394 9.15694343 5.548738 2.48356254 2.47685405 5.4658595 6.07177934 5.56358447 9.14478814 0 1.1000741-2.61386252 2.9908969-2.64082114 3.008894-.7110335.4971705-1.4917101.3149497-1.80959713-.1372281-.19320342-.2744561-2.19712724-3.2811005-2.42290565-3.6489167-.09884826-.1608492-.14714912-.3554431-.14714912-.5702838 0-.2744561.07975258-.5770327.23701117-.8751101.1527655-.2902036.65262318-1.1664385.89862055-1.594995-.2673396-.3768148-.94804468-1.26429792-2.351016-2.66357424-1.39173858-1.39027776-2.28923588-2.07641806-2.67002628-2.34187563-.4302146.2452108-1.3086162.74238132-1.5972981.89423205-.5447887.28682915-1.0907006.31944893-1.4568885.08661115-.3459689-.2182151-3.3383754-2.21027167-3.6225641-2.41611376-.2695862-.19234427-.4144887-.5399137-.4144887-.91672847 0-.29695252.089862-.61190217.2808189-.88523348.0190957-.02699568 1.9039523-2.6680735 2.9957762-2.63320406z";
    };
    readonly removed: {
        readonly viewBox: "0 0 24 24";
        readonly fill: "#ed4245";
        readonly path: "m18.4 4-6.4 6.4-6.4-6.4-1.6 1.6 6.4 6.4-6.4 6.4 1.6 1.6 6.4-6.4 6.4 6.4 1.6-1.6-6.4-6.4 6.4-6.4z";
    };
    readonly restored: {
        readonly viewBox: "0 0 24 24";
        readonly fill: "#3ba55c";
        readonly path: "m21 7-12 12-5.5-5.5 1.41-1.41 4.09 4.08 10.59-10.58";
    };
};
export type SystemMessageType = keyof typeof ICONS | keyof typeof PICTURES | 'stream';
export declare function SystemMessageIcon({ type }: {
    type: SystemMessageType;
}): import("react").JSX.Element;
export {};
