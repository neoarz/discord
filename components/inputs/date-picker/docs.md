A Date Picker is a box with a date and a calendar that opens under it. Discord uses it when you plan an event, and in the filters of its search. Put it inside a [Field](/components/field) to give it a label.

Days are always written as year, month and day, such as `2026-12-25`, both in the fields and in what `onChange` gives you. In the box, that day is shown as "Dec 25, 2026".

Press Down to open the calendar. The arrow keys move by day or week. Page Up and Page Down move by month, Home and End by year. Escape returns to the field.

## Calendar Only

DatePickerCalendar is the calendar without the box. It does not keep the choice: set `value` yourself in `onSelect`.

```tsx
const [day, setDay] = useState('2026-12-25');
<DatePickerCalendar value={day} min="2026-12-01" onSelect={setDay} />
```

## Examples

### basic: Empty and Open
