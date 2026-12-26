import { SearchBar } from '#components/search-bar';

export default function SearchBarBasic() {
  return (
    <div className="w-[320px] grid gap-4 p-6">
      <SearchBar />
      <SearchBar defaultValue="notifications" />
      <SearchBar size="sm" placeholder="Search Roles" />
      <SearchBar disabled />
    </div>
  );
}
