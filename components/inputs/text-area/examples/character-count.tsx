import { TextArea } from '#components/text-area';

export default function TextAreaCharacterCount() {
  return (
    <div className="w-[400px] p-6">
      <TextArea aria-label="About me" defaultValue="I run the game nights. Tell me which game you want to play and when you have time." rows={4} maxLength={190} showCharacterCount />
    </div>
  );
}
