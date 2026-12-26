import { Card } from '#components/card';

export default function CardBasic() {
  return (
    <div className="w-[420px] py-4 grid gap-3 px-4 text-[14px]/[18px]">
      <Card className="p-4">Visible to everyone in Game Night. <a href="#card">Edit</a></Card>
      <Card variant="success" className="p-4">Your account is all good</Card>
      <Card variant="warning" className="p-4">This invite expires tomorrow</Card>
      <Card variant="danger" className="p-4">Your payment failed</Card>
      <Card variant="brand" className="p-4">You have a free trial. <a href="#card">Learn more</a></Card>
      <Card variant="outline" className="p-4">Hidden from everyone else</Card>
    </div>
  );
}
