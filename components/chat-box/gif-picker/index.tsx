import { Fragment, useState } from 'react';
import { cn } from '#utils';
import { Button } from '#components/button';
import { ButtonGroup } from '#components/button-group';
import { GifFavoriteButton } from '#components/gif';
import { Icon } from '#components/icon';
import { SearchBar } from '#components/search-bar';

export interface GifPickerCategory {
  /** The words in the middle of the picture. Different for each category. */
  readonly name: string;
  /** The URL of the picture, GIF or video behind the words. */
  readonly image: string;
  /** `favorites` covers the picture in blurple. `trending` puts a chart icon before the words. */
  readonly type?: 'favorites' | 'trending';
}

export interface GifPickerResult {
  /** The URL of the GIF. An `mp4` or `webm` plays as a video without sound. */
  readonly src: string;
  /** What it shows, read by screen readers. Different for each result. */
  readonly description: string;
  /** The height divided by the width, so the place has its size before the GIF loads. */
  readonly ratio: number;
  /** Fills the star in the corner at first. The star shows while you point at the GIF. */
  readonly favorite?: boolean;
}

export interface GifPickerProps {
  /** The large tiles you see first, two in a row. */
  categories?: readonly GifPickerCategory[];
  /** GIFs in two columns, in place of the categories. An empty list says that nothing matches. */
  results?: readonly GifPickerResult[];
  /** Heading for Trending GIFs or Favorites. Use `query` for any other category. */
  title?: string;
  /** The open category is your favorites: the search bar stands beside the `title`. With empty `results` it explains how to add a favorite. */
  favorites?: boolean;
  /** Draws gray tiles in place of the categories or results. */
  loading?: boolean;
  /** The text in the search bar at first. The search does not filter the `results`. */
  defaultQuery?: string;
  /** Search text you control, such as the name of a category. */
  query?: string;
  /** Up to five alternative searches to offer below the results. */
  suggestions?: readonly string[];
  /** Called with the text in the search bar when it changes. Load new `results` then. */
  onQueryChange?: (query: string) => void;
  /** Called by the back arrow, which is there with a `title` or `results`. The arrow also empties the search bar. */
  onBack?: () => void;
  /** Called with the name of the category you click. */
  onSelectCategory?: (name: string) => void;
  /** Called with the result you click. */
  onSelect?: (result: GifPickerResult) => void;
  /** Called by the star of a result, with whether it is a favorite now. */
  onFavoriteChange?: (result: GifPickerResult, favorite: boolean) => void;
  /** Classes for the outer box. */
  className?: string;
}

const COLUMNS = [0, 1] as const;
const PLACEHOLDER_HEIGHTS = [180, 130, 150, 210, 125, 165] as const;

const FAVORITE_HINTS = [
  { text: 'Click the star in the corner of a gif to favorite it', spacers: 0 },
  { text: 'Favorites will show up here!', spacers: 0 },
  { text: 'So uhh… maybe go favorite some GIFs?', spacers: 15 },
  { text: 'Uh, go favorite them… please', spacers: 16 },
  { text: 'Why uh are you still here?', spacers: 0 },
] as const;

function resultColumns(results: readonly GifPickerResult[]) {
  const columns: [GifPickerResult[], GifPickerResult[]] = [[], []];
  const heights: [number, number] = [0, 0];
  for (const result of results) {
    const index = heights[0] <= heights[1] ? 0 : 1;
    columns[index].push(result);
    heights[index] += result.ratio;
  }
  return columns;
}

/** Fills an ExpressionPicker. */
export function GifPicker({ categories = [], results, title, favorites, loading, defaultQuery = '', query: controlledQuery, suggestions = [], onQueryChange, onBack, onSelectCategory, onSelect, onFavoriteChange, className }: GifPickerProps) {
  const [text, setQuery] = useState(defaultQuery);
  const query = controlledQuery ?? text;
  const isWithoutFavorites = favorites && !loading && results?.length === 0 && query === '';

  function find(text: string) {
    if (controlledQuery === undefined) setQuery(text);
    onQueryChange?.(text);
  }

  function goBack() {
    if (query) find('');
    onBack?.();
  }

  const search = <SearchBar placeholder={favorites ? 'Search Favorites' : 'Search Klipy'} value={query} onChange={(event) => find(event.currentTarget.value)} />;
  return (
    <div className={cn('flex h-full flex-col overflow-hidden bg-dc-background-base-lower font-dc text-dc-text', className)}>
      <div className="flex shrink-0 items-center border-b border-dc-border-subtle bg-dc-background-surface-high px-4 pb-3">
        {(title || results) && (
          <button type="button" aria-label="Back" className="dc-focus-ring mr-2 flex h-7 shrink-0 cursor-pointer items-center rounded-[4px] text-dc-text-muted hover:text-dc-text" onClick={goBack}>
            <Icon name="arrow-small-left" size={24} />
          </button>
        )}
        {title ? (
          <div className="flex min-w-0 grow items-center gap-6">
            <h2 className="ml-2 min-w-0 truncate text-[16px]/[20px] font-semibold text-dc-text-strong">{title}</h2>
            {favorites && !isWithoutFavorites && <div className="min-w-0 flex-1">{search}</div>}
          </div>
        ) : search}
      </div>
      <div className={cn('dc-scrollbar-thin dc-scrollbar-fade min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable]', !isWithoutFavorites && 'pt-3 pr-1 pb-3 pl-3')}>
        {loading && !title && !results && <div aria-busy="true" className="grid grid-cols-2 gap-3 opacity-10">{Array.from({ length: 8 }, (_, index) => <div key={index} className="h-[110px] rounded-[5px] bg-black" />)}</div>}
        {loading && (title || results) && (
          <div aria-busy="true" className="flex items-start gap-3">
            {COLUMNS.map((column) => (
              <div key={column} className="grid min-w-0 flex-1 gap-3">
                {PLACEHOLDER_HEIGHTS.filter((_, index) => index % COLUMNS.length === column).map((height) => <div key={height} className="rounded-[5px] bg-dc-background-mod-muted" style={{ height }} />)}
              </div>
            ))}
          </div>
        )}
        {isWithoutFavorites && (
          <div className="my-1.5 ml-1.5 grid grid-cols-3">
            {FAVORITE_HINTS.map(({ text, spacers }, index) => (
              <Fragment key={text}>
                <p className="relative m-1.5 flex h-40 items-center justify-center rounded-[5px] bg-dc-background-mod-muted p-5 text-center text-[15px]/[24px]">
                  {index === 0 && <Icon name="star" size={29} className="absolute top-1.5 right-1.5 text-dc-text-feedback-warning" />}
                  {text}
                </p>
                {Array.from({ length: spacers }, (_, spacer) => <span key={spacer} className="h-40" />)}
              </Fragment>
            ))}
          </div>
        )}
        {!loading && !results && (
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => <GifPickerCategoryButton key={category.name} category={category} onClick={() => onSelectCategory?.(category.name)} />)}
          </div>
        )}
        {!loading && results && results.length > 0 && (
          <div className="flex items-start gap-3">
            {resultColumns(results).map((column, index) => (
              <div key={index} className="grid min-w-0 flex-1 gap-3">
                {column.map((result) => <GifPickerItem key={result.description} result={result} onClick={() => onSelect?.(result)} onFavoriteChange={(favorite) => onFavoriteChange?.(result, favorite)} />)}
              </div>
            ))}
          </div>
        )}
        {!loading && results && results.length > 0 && !favorites && suggestions.length > 0 && (
          <div className="py-8 text-center">
            <p className="mb-2 text-[16px]/[20px] font-medium text-dc-text-feedback-warning">Your perfect GIF is in another castle. Try the suggested keywords below!</p>
            <ButtonGroup>
              {suggestions.slice(0, 5).map((word) => <Button key={word} variant="secondary" size="sm" onClick={() => find(word)}>{word}</Button>)}
            </ButtonGroup>
          </div>
        )}
        {!loading && results?.length === 0 && !isWithoutFavorites && (
          <p className="flex h-full items-center justify-center text-center text-[14px]/[18px] font-medium text-dc-primary-400 dc-light:text-[#99aab5]">
            {favorites ? 'No favorite GIFs match your search.' : 'No GIFs match your search.'}
          </p>
        )}
      </div>
    </div>
  );
}

interface GifPickerCategoryButtonProps {
  category: GifPickerCategory;
  onClick: () => void;
}

function GifPickerCategoryButton({ category: { name, image, type }, onClick }: GifPickerCategoryButtonProps) {
  return (
    <button type="button" className="group/category dc-focus-ring relative h-[110px] cursor-pointer overflow-hidden rounded-[5px] bg-dc-primary-800 text-left" onClick={onClick}>
      <GifPickerMedia src={image} />
      <span className={cn('absolute inset-0 rounded-[4px] border border-transparent transition-[backdrop-filter] duration-150 ease-out group-hover/category:rounded-[5px] group-hover/category:border-dc-border-strong group-hover/category:backdrop-blur-[4px] group-hover/category:backdrop-brightness-60', type === 'favorites' ? 'bg-dc-background-brand/80' : 'bg-dc-background-scrim')} />
      <span className="absolute inset-0 flex items-center justify-center text-[16px]/[16px] font-semibold text-white [text-shadow:0_1px_1px_rgb(0_0_0/0.6)]">
        {type === 'trending' && <Icon name="analytics" size={20} className="mr-1 shrink-0" />}
        {name}
      </span>
    </button>
  );
}

function GifPickerItem({ result: { src, description, ratio, favorite }, onClick, onFavoriteChange }: { result: GifPickerResult; onClick: () => void; onFavoriteChange: (favorite: boolean) => void }) {
  return (
    <div className="group/result relative overflow-hidden rounded-[5px] outline-offset-0 outline-dc-border-focus transition-shadow duration-150 ease-out focus-within:outline-2 hover:shadow-[0_0_0_1px_var(--dc-border-subtle),var(--dc-shadow-low)]" style={{ aspectRatio: 1 / ratio }}>
      <button type="button" aria-label={description} className="block size-full cursor-pointer outline-none" onClick={onClick}><GifPickerMedia src={src} /></button>
      <span className="pointer-events-none absolute inset-0 group-hover/result:bg-linear-to-b group-hover/result:from-dc-background-mod-strong group-hover/result:to-dc-background-mod-subtle" />
      <span className="absolute top-1 right-1 -translate-y-2.5 opacity-0 transition duration-200 group-focus-within/result:translate-y-0 group-focus-within/result:opacity-100 group-hover/result:translate-y-0 group-hover/result:opacity-100"><GifFavoriteButton defaultFavorite={favorite} onChange={onFavoriteChange} /></span>
    </div>
  );
}

function GifPickerMedia({ src }: { src: string }) {
  const className = 'size-full object-cover';
  return /\.(?:mp4|webm)(?:$|\?)/i.test(src) ? <video className={className} src={src} autoPlay loop muted playsInline aria-hidden /> : <img className={className} src={src} alt="" />;
}
