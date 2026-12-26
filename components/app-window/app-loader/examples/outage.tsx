import { AppLoader } from '#components/app-loader';

export default function AppLoaderOutage() {
  return (
    <div className="w-[700px]">
      <AppLoader className="h-110" title="Messages are slow to send">We found the cause and are working on a fix.</AppLoader>
    </div>
  );
}
