import { KeybindRecorder } from '#components/keybind-recorder';

export default function KeybindRecorderBasic() {
  return (
    <div className="w-[400px] grid gap-4 p-6">
      <KeybindRecorder />
      <KeybindRecorder defaultShortcut="ctrl+shift+m" />
      <KeybindRecorder recording />
      <KeybindRecorder defaultShortcut="ctrl+shift+m" disabled />
      <KeybindRecorder defaultShortcut="alt+c" keycaps />
    </div>
  );
}
