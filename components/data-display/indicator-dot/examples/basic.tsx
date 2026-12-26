import { Icon } from '#components/icon';
import { IndicatorDot } from '#components/indicator-dot';

export default function IndicatorDotBasic() {
  return (
    <div className="flex w-[360px] items-center justify-between p-6 text-[14px]/[18px] font-medium text-dc-text">
      {(['primary', 'notification', 'neutral', 'active'] as const).map((variant) => <IndicatorDot key={variant} variant={variant} />)}
      {(['xs', 'sm', 'md', 'lg'] as const).map((size) => <IndicatorDot key={size} size={size} />)}
      <span className="flex items-center gap-2">Wishlist<IndicatorDot aria-label="New" /></span>
      <span className="relative text-dc-interactive-icon"><Icon name="bell" size={24} /><IndicatorDot variant="notification" cutout className="absolute right-0 bottom-0" /></span>
    </div>
  );
}
