import { Button } from '#components/button';
import { Spinner } from '#components/spinner';

export default function SpinnerBasic() {
  return (
    <div className="flex items-center gap-8 px-6 py-4">
      <Spinner />
      <Spinner type="spinning-circle" />
      <Spinner type="spinning-circle-simple" />
      <Spinner type="chasing-dots" />
      <Button variant="primary" loading>Save</Button>
    </div>
  );
}
