import { DisplayName } from '#components/display-name';

export default function DisplayNameEffects() {
  return (
    <div className="w-[320px] py-4 grid justify-items-start gap-4 px-5 text-[24px]/[32px] font-semibold">
      <DisplayName effect="solid" colors={['#eb459e']}>neo</DisplayName>
      <DisplayName effect="gradient" colors={['#ff4cd2', '#5865f2']}>neo</DisplayName>
      <DisplayName effect="neon" colors={['#eb459e']}>neo</DisplayName>
      <DisplayName effect="toon" colors={['#3498db']}>neo</DisplayName>
      <DisplayName effect="pop" colors={['#2ecc71']}>neo</DisplayName>
      <DisplayName effect="prism" colors={['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#b983ff']}>neo</DisplayName>
      <DisplayName effect="gummy" colors={['#e39ab8', '#dc6f7f', '#dba99b', '#d9a45f']}>neo</DisplayName>
      <DisplayName effect="prism" colors={['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#b983ff']} animated>sam</DisplayName>
    </div>
  );
}
