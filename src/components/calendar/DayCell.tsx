export default function DayCell({ date, range, selectDate }: any) {
  if (!date) return <div />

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
        rounded-xl cursor-pointer text-gray-900 font-medium

        ${isInRange ? 'bg-blue-200' : ''}
        hover:bg-blue-100
      `}
    >
      {date.getDate()}
    </div>
  )
}