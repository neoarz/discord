import { Badge } from '#components/badge';

export default function BadgeRarity() {
  return (
    <div className="w-[300px] py-4 flex gap-2 px-4">
      <Badge variant="common">Common</Badge>
      <Badge variant="rare">Rare</Badge>
      <Badge variant="epic">Epic</Badge>
      <Badge variant="mythic">Mythic</Badge>
    </div>
  );
}
