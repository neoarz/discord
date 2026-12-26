import { TextArea } from '#components/text-area';

export default function TextAreaBasic() {
  return (
    <div className="w-[400px] grid gap-4 p-6">
      <TextArea aria-label="Reason" placeholder="Why?" />
      <TextArea aria-label="About me" defaultValue={'I run the game nights.\nAsk me anything.'} />
    </div>
  );
}
