import { SegmentedControl } from '#components/segmented-control';

const VIEWS = [
  { value: 'list', label: 'List', icon: 'list-bullets' },
  { value: 'grid', label: 'Grid', icon: 'grid-square' },
  { value: 'image', label: 'Pictures', icon: 'image' },
] as const;

const QUALITY = [{ value: '720', label: '720p' }, { value: '1080', label: '1080p' }, { value: 'source', label: 'Source' }];

export default function SegmentedControlBasic() {
  return (
    <div className="w-[320px] grid gap-4 p-6">
      <SegmentedControl aria-label="View" options={VIEWS} defaultValue="grid" />
      <SegmentedControl aria-label="Quality" options={QUALITY} defaultValue="1080" />
      <SegmentedControl aria-label="Quality" options={QUALITY} disabled />
    </div>
  );
}
