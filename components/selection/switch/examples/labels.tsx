import { Switch } from '#components/switch';

export default function SwitchLabels() {
  return (
    <div className="w-[480px] grid gap-6 p-6">
      <Switch defaultChecked>Show emoji reactions</Switch>
      <Switch description="Only you can see this. Others still see your messages.">Hide my activity</Switch>
      <Switch defaultChecked disabled description="A moderator turned this on.">Require an account</Switch>
      <Switch defaultChecked showIcons>With icons</Switch>
    </div>
  );
}
