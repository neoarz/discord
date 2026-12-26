import { Paginator } from '#components/paginator';

export default function PaginatorBasic() {
  return (
    <div className="grid w-[512px]">
      <Paginator pageCount={5} />
      <Paginator pageCount={40} defaultPage={12} />
      <Paginator pageCount={40} defaultPage={40} />
    </div>
  );
}
