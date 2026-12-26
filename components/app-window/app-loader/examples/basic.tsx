import { AppLoader } from '#components/app-loader';
import { KeyCombo } from '#components/key-combo';

export default function AppLoaderBasic() {
  return (
    <div className="w-[700px]">
      <AppLoader className="h-130" showProblems>
        You can press <KeyCombo shortcut="up" className="-mr-0.5 inline-flex -translate-y-px" /> to quickly edit your most recent message.
      </AppLoader>
    </div>
  );
}
