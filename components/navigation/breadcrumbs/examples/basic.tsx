import { Breadcrumbs } from '#components/breadcrumbs';

export default function BreadcrumbsBasic() {
  return (
    <div className="grid w-[400px] gap-4">
      <Breadcrumbs items={[{ label: 'Integrations' }, { label: 'Webhooks' }]} />
      <Breadcrumbs items={[{ label: 'Notifications' }, { label: 'Server Notifications' }, { label: 'Game Night' }]} />
      <Breadcrumbs items={[{ label: 'Select' }, { label: 'Payment' }, { label: 'Review' }]} selected={1} />
    </div>
  );
}
