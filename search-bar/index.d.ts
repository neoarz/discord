import { type TextInputProps } from '../text-input/index.js';
export type SearchBarProps = Omit<TextInputProps, 'icon' | 'type'>;
export declare function SearchBar({ placeholder, clearable, ...props }: SearchBarProps): import("react").JSX.Element;
