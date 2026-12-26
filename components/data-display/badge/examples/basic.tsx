import { Badge } from '#components/badge';

export default function BadgeBasic() {
  return (
    <div className="w-[380px] py-4 flex flex-wrap gap-2 px-4">
      <Badge variant="primary">New</Badge>
      <Badge>Beta</Badge>
      <Badge variant="success">Early Access</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Critical</Badge>
      <Badge variant="notification">Unread</Badge>
      <Badge variant="expressive">Expressive</Badge>
      <Badge variant="inverted">Inverted</Badge>
      <Badge variant="nitro" icon="nitro-wheel">Free Trial</Badge>
    </div>
  );
}
