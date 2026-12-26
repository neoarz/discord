import { DatePicker } from '#components/date-picker';

export default function DatePickerBasic() {
  return (
    <div className="w-[370px] grid gap-4 p-6">
      <DatePicker />
      <DatePicker defaultValue="2027-01-08" min="2027-01-04" open />
    </div>
  );
}
