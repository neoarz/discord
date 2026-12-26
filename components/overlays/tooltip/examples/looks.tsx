import { TooltipBubble, TooltipContent } from '#components/tooltip';

export default function TooltipLooks() {
  return (
    <div className="w-[440px] grid justify-items-center gap-6 p-6">
      <TooltipBubble shortcut="mod+shift+m">Mute</TooltipBubble>
      <TooltipBubble><TooltipContent title="Early Supporter">Got Nitro before October 2018</TooltipContent></TooltipBubble>
      <TooltipBubble><TooltipContent title="Game Night" image="/images/servers/game-night.webp">You and 3 friends are members of this server</TooltipContent></TooltipBubble>
      <TooltipBubble><TooltipContent size="lg" title="Game Night" image="/images/servers/game-night.webp" imageSize={80}>You and 3 friends are members of this server</TooltipContent></TooltipBubble>
      <TooltipBubble compact>a-channel-with-a-name-that-is-cut-off</TooltipBubble>
    </div>
  );
}
