import { EmptyState } from '#components/empty-state';
import noBansLightImage from '#assets/no-bans-light.svg';
import noBansImage from '#assets/no-bans.svg';

export default function EmptyStateBasic() {
  return (
    <div className="w-[520px] px-4 py-10">
      <EmptyState image={noBansImage} imageLight={noBansLightImage} imageWidth={256} imageHeight={212} title="No Bans">
        <p className="mx-auto max-w-[300px]">You haven't banned anybody...<br />but if and when you must, do not hesitate!</p>
      </EmptyState>
    </div>
  );
}
