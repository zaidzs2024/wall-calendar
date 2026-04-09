'use client'
import { useState } from 'react'

export function useCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [range, setRange] = useState({ start: null as Date | null, end: null as Date | null })

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const totalDays = new Date(year, month + 1, 0).getDate()

  const days: (Date | null)[] = []

  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let i = 1; i <= totalDays; i++) days.push(new Date(year, month, i))

  while (days.length < 42) days.push(null)

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
    setRange({ start: null, end: null })
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
    setRange({ start: null, end: null })
  }

  const selectDate = (date: Date) => {
    if (!range.start) return setRange({ start: date, end: null })
    if (!range.end) return setRange({ start: range.start, end: date })
    setRange({ start: date, end: null })
  }

  return { currentDate, days, nextMonth, prevMonth, range, selectDate }
}