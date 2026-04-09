'use client'

import { useEffect, useState } from 'react'

export default function NotesPanel({ range }: any) {
  const [note, setNote] = useState('')
  const [savedNote, setSavedNote] = useState('')
  const [hasNote, setHasNote] = useState(false)
  const [showNote, setShowNote] = useState(false)

  // 🔑 Unique key per date
  const key = range?.start
    ? `note-${range.start.toDateString()}`
    : 'month-note'

  // 📥 Check if note exists
  useEffect(() => {
    const existing = localStorage.getItem(key)

    setHasNote(!!existing)
    setSavedNote(existing || '')
    setNote('')              // clear typing box
    setShowNote(false)       // hide note initially
  }, [key])

  // 💾 Save
  const handleSave = () => {
    if (!note.trim()) return

    localStorage.setItem(key, note)
    setSavedNote(note)
    setHasNote(true)
    setNote('')             // ✅ clear after save
    setShowNote(false)
  }

  // 👁 View note
  const handleView = () => {
    setShowNote(true)
  }

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm flex flex-col">

      {/* TITLE */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        Notes
      </h3>

      {/* CONTEXT */}
      <p className="text-xs text-gray-500 mb-3">
        {range?.start
          ? `For ${range.start.toDateString()}`
          : 'For this month'}
      </p>

      {/* VIEW BUTTON */}
      {hasNote && !showNote && (
        <button
          onClick={handleView}
          className="mb-3 py-2 bg-green-500 text-white rounded-xl hover:bg-green-600 transition"
        >
          View Saved Note
        </button>
      )}

      {/* SHOW SAVED NOTE */}
      {showNote && (
        <div className="mb-3 p-3 bg-gray-100 rounded-xl text-gray-800 text-sm">
          {savedNote}
        </div>
      )}

      {/* TEXTAREA */}
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your notes..."
        className="w-full h-32 p-3 border border-gray-300 rounded-xl text-gray-900 bg-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      {/* SAVE BUTTON */}
      <button
        onClick={handleSave}
        className="mt-4 w-full py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition"
      >
        Save Note
      </button>
    </div>
  )
}