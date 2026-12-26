import { NitroTooltip } from '#components/nitro-tooltip';
import nitroGoldImage from '#assets/badges/nitro-gold.png';
import nitroSilverImage from '#assets/badges/nitro-silver.png';
import questImage from '#assets/badges/quest.png';

export default function NitroTooltipBasic() {
  return (
    <div className="w-[480px] py-4 flex flex-wrap items-start justify-center gap-6 pt-6 pb-8">
      <NitroTooltip variant="nitro" title="Gold" eyebrow="Nitro" description="Subscriber since Nov 4, 2025" image={nitroGoldImage} />
      <NitroTooltip title="Completed a Quest" rarity="epic" image={questImage} />
      <NitroTooltip title="Silver" eyebrow="Nitro" image={nitroSilverImage} progress={{ value: 60, text: '5d' }} />
    </div>
  );
}
