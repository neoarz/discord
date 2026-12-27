import type { ComponentProps } from 'react';
declare const EFFECTS: {
    readonly solid: "text-(--dc-name)";
    readonly gradient: readonly ["bg-clip-text [-webkit-text-fill-color:transparent]", "bg-[linear-gradient(to_bottom_right,var(--dc-name-stops))]"];
    readonly prism: readonly ["bg-clip-text [-webkit-text-fill-color:transparent]", "bg-[linear-gradient(90deg,var(--dc-name-stops))]"];
    readonly neon: "relative z-0 -m-[calc(4px+0.12em)] p-[calc(4px+0.12em)] text-white [-webkit-text-stroke:calc(1px+0.04em)_hsl(from_var(--dc-name)_h_calc(s*1.2)_min(60,l+10))] [paint-order:stroke_fill] [text-shadow:0_0_calc(4px+0.12em)_var(--dc-name)]";
    readonly toon: readonly ["before:absolute before:truncate before:content-[attr(data-discord-name)] before:bg-clip-text before:[-webkit-text-fill-color:transparent]", "relative -mx-[calc(1.6px+0.04em)] -mb-[calc(1.6px+0.04em)] px-[calc(1.6px+0.04em)] pb-[calc(1.6px+0.04em)] text-(--dc-name-outline) [--dc-name-outline:hsl(from_var(--dc-name)_h_s_max(12,l*0.4))] [-webkit-text-stroke:calc(1.6px+0.04em)_var(--dc-name-outline)] [paint-order:stroke_fill]", "before:inset-0 before:px-[calc(1.6px+0.04em)] before:bg-size-[100%_400%] before:[-webkit-text-stroke:0_transparent]", "before:bg-[linear-gradient(180deg,#fff_0,var(--dc-name-lighter)_8%,var(--dc-name-light)_15%,var(--dc-name)_25%,var(--dc-name-lighter)_45%,var(--dc-name)_55%,#fff_75%,var(--dc-name-lighter)_83%,var(--dc-name-light)_90%,var(--dc-name)_100%)]"];
    readonly pop: readonly ["before:absolute before:truncate before:content-[attr(data-discord-name)] before:bg-clip-text before:[-webkit-text-fill-color:transparent]", "relative isolate -mb-[calc(1.2px+0.12em)] -ml-[calc(1.2px+0.04em)] pb-[calc(1.2px+0.12em)] pl-[calc(1.2px+0.04em)] text-white [-webkit-text-stroke:calc(1.2px+0.04em)_hsl(from_var(--dc-name)_h_s_calc(l*0.2))] [paint-order:stroke_fill]", "before:top-0 before:left-0 before:-z-1 before:w-[calc(100%-1.2px-0.04em)] before:bg-size-[200%_200%] before:bg-position-[100%_0] before:pl-[calc(1.2px+0.04em)] before:[-webkit-text-stroke:calc(1.2px+0.04em)_transparent] before:[transform:translateY(0.08em)]", "before:bg-[linear-gradient(to_bottom_left,var(--dc-name-light)_6%,var(--dc-name)_20%,var(--dc-name)_50%,var(--dc-name-light)_56%,var(--dc-name)_70%)]"];
    readonly gummy: "relative [font-kerning:none] [font-variant-ligatures:none]";
};
declare const FONTS: {
    readonly tempo: "font-['Tempo','gg_sans',Arial,sans-serif] tracking-[.03em]";
    readonly sakura: "font-['Sakura','gg_sans',Arial,sans-serif] tracking-[.04em]";
    readonly jellybean: "font-['Jellybean','gg_sans',Arial,sans-serif]";
    readonly modern: "font-['Modern','gg_sans',Arial,sans-serif] tracking-[.01em]";
    readonly medieval: "font-['Medieval','gg_sans',Arial,sans-serif] tracking-[.02em]";
    readonly '8bit': "font-['8Bit','gg_sans',Arial,sans-serif] tracking-[.02em]";
    readonly vampyre: "font-['Vampyre','gg_sans',Arial,sans-serif] tracking-[.01em]";
    readonly 'monkey-bars': "font-['Monkey_Bars','gg_sans',Arial,sans-serif]";
    readonly mainframe: "font-['Mainframe','gg_sans',Arial,sans-serif] tracking-[.03em]";
    readonly headbang: "font-['Headbang','gg_sans',Arial,sans-serif]";
    readonly journal: "font-['Journal','gg_sans',Arial,sans-serif]";
};
export interface DisplayNameProps extends Omit<ComponentProps<'span'>, 'color' | 'children'> {
    /** The name as plain text. */
    children: string;
    /** The color of the highest role, as any CSS color. Two or three colors make a gradient. Ignored when `effect` is set. */
    roleColor?: string | readonly string[];
    /** Draws the moving glow that a role gradient has while you point at the message. Needs two or more colors in `roleColor`. */
    glowing?: boolean;
    /** The Nitro style of the name. It replaces `roleColor`. */
    effect?: keyof typeof EFFECTS;
    /** The colors of the `effect`. Leave them out or pass an empty list for the colors Discord starts with. */
    colors?: readonly string[];
    /** The Nitro font of the name. Without one it is gg sans. */
    font?: keyof typeof FONTS;
    /** Moves the `effect`, as Discord does while you point at the row. `solid` and `gradient` do not move. */
    animated?: boolean;
}
export type DisplayNameStyle = Pick<DisplayNameProps, 'effect' | 'colors' | 'font'>;
export declare function DisplayName({ children, roleColor, glowing, effect, colors: suppliedColors, font, animated, className: ownClass, style, ...props }: DisplayNameProps): import("react").JSX.Element;
export {};
