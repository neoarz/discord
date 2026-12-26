import { DisplayName } from '#components/display-name';

const FONTS = ['tempo', 'sakura', 'jellybean', 'modern', 'medieval', '8bit', 'vampyre', 'monkey-bars', 'mainframe', 'headbang', 'journal'] as const;

export default function DisplayNameFonts() {
  return (
    <div className="grid w-[460px] grid-cols-3 gap-x-6 gap-y-3 p-6 text-[20px]/[28px]">
      {FONTS.map((font) => <DisplayName key={font} font={font}>{font}</DisplayName>)}
    </div>
  );
}
