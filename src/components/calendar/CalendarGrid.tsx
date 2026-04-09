import DayCell from './DayCell'

export default function CalendarGrid({ days, range, selectDate }: any) {
  const weekDays = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  return (
    <div>
      <div className="grid grid-cols-7 mb-2 text-gray-500 text-xs font-semibold">
        {weekDays.map((d) => (
          <div key={d} className="text-center">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((date: any, i: number) => (
          <DayCell key={i} date={date} range={range} selectDate={selectDate} />
        ))}
      </div>
    </div>
  )
}