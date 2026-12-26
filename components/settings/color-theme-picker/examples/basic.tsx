import { Button } from '#components/button';
import { ColorThemePicker } from '#components/color-theme-picker';

export default function ColorThemePickerBasic() {
  return (
    <div className="grid w-[640px] shrink-0 gap-10 p-3">
      <ColorThemePicker defaultValue="Chroma Glow" custom="linear-gradient(120deg, #7c3aed, #f97316)" />
      <ColorThemePicker actions={<><Button variant="secondary" size="md">Preview Theme</Button><Button variant="expressive" size="md" icon="nitro-wheel">Unlock with Nitro</Button></>} />
    </div>
  );
}
