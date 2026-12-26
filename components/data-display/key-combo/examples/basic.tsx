import { KeyCombo } from '#components/key-combo';

export default function KeyComboBasic() {
  return (
    <div className="w-[260px] py-4 grid justify-items-start gap-3 px-4">
      <KeyCombo shortcut="mod+k" />
      <KeyCombo shortcut="mod+shift+u" />
      <KeyCombo shortcut="alt+up" />
      <KeyCombo shortcut="mod+shift+u" platform="windows" />
      <KeyCombo shortcut="alt+down" platform="windows" />
      <KeyCombo shortcut="escape" muted />
    </div>
  );
}
