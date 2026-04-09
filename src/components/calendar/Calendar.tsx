'use client'

import { useCalendar } from '@/hooks/useCalendar'
import { monthImages } from '@/utils/monthImages'
import Header from './Header'
import CalendarGrid from './CalendarGrid'
import NotesPanel from '../notes/NotesPanel'
import HeroImage from '../layout/HeroImage'

export default function Calendar() {
  const calendar = useCalendar()
  const imageUrl = monthImages[calendar.currentDate.getMonth()]

  return (
    <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden">

      <div className="grid md:grid-cols-3 min-h-[500px]">

        <div className="hidden md:block">
          <HeroImage imageUrl={imageUrl} />
        </div>

        <div className="p-6">
          <Header {...calendar} />
          <CalendarGrid {...calendar} />
        </div>

        <div className="p-6 bg-gray-50 border-l">
          <NotesPanel range={calendar.range} />
        </div>

      </div>

    </div>
  )
}