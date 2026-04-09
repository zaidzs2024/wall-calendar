export default function DayCell({ date, range, selectDate }: any) {
  if (!date) return <div />

  const today = new Date()

  const isToday =
    date.toDateString() === today.toDateString()

  const isSelected =
    range.start &&
    !range.end &&
    date.toDateString() === range.start.toDateString()

  const isInRange =
    range.start &&
    range.end &&
    date >= range.start &&
    date <= range.end

  return (
    <div
      onClick={() => selectDate(date)}
      className={`
        h-12 flex items-center justify-center
        rounded-xl cursor-pointer text-sm font-medium
        text-gray-900 transition-all

        ${isSelected ? 'bg-blue-600 text-white' : ''}
        ${isInRange ? 'bg-blue-200' : ''}

        ${isToday ? 'ring-2 ring-blue-500' : ''}

        hover:bg-blue-100
      `}
    >
      {date.getDate()}
    </div>
  )
}