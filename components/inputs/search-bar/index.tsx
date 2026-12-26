import { TextInput, type TextInputProps } from '#components/text-input';

export type SearchBarProps = Omit<TextInputProps, 'icon' | 'type'>;

export function SearchBar({ placeholder = 'Search', clearable = true, ...props }: SearchBarProps) {
  return <TextInput role="searchbox" aria-label={placeholder} placeholder={placeholder} icon="magnifying-glass" clearable={clearable} {...props} />;
}
