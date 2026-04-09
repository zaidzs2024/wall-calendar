export default function Header({ currentDate, nextMonth, prevMonth }: any) {
  return (
    <div className="flex justify-between items-center mb-6">

      <button
        onClick={prevMonth}
        className="px-4 py-2 bg-gray-200 rounded-xl font-medium"
      >
        ←
      </button>

      <h2 className="text-xl font-bold text-gray-900">
        {currentDate.toLocaleString('default', {
          month: 'long',
          year: 'numeric',
        })}
      </h2>

      <button
        onClick={nextMonth}
        className="px-4 py-2 bg-gray-200 rounded-xl font-medium"
      >
        →
      </button>

    </div>
  )
}