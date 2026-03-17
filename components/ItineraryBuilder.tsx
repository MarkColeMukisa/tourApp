'use client'
import { useState } from 'react'
import { Plus, Trash2, MoveUp, MoveDown, Save, Printer } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useData } from '@/context/DataContext'
import type { Itinerary, ItineraryDay } from '@/types'

export default function ItineraryBuilder({ initial }: { initial?: Itinerary }) {
  const { currentUser } = useAuth()
  const { addItinerary, updateItinerary } = useData()
  const [name, setName] = useState(initial?.name ?? '')
  const [days, setDays] = useState<ItineraryDay[]>(initial?.days ?? [])
  const [saved, setSaved] = useState(false)

  const addDay = () => {
    setDays(prev => [...prev, { day: prev.length + 1, activities: [] }])
    setSaved(false)
  }

  const removeDay = (idx: number) => {
    setDays(prev => prev.filter((_, i) => i !== idx).map((d, i) => ({ ...d, day: i + 1 })))
    setSaved(false)
  }

  const moveDay = (idx: number, dir: -1 | 1) => {
    const next = [...days]
    const swap = idx + dir
    if (swap < 0 || swap >= next.length) return;
    [next[idx], next[swap]] = [next[swap], next[idx]]
    setDays(next.map((d, i) => ({ ...d, day: i + 1 })))
    setSaved(false)
  }

  const addActivity = (dayIdx: number) => {
    setDays(prev => prev.map((d, i) => i === dayIdx
      ? { ...d, activities: [...d.activities, { time: '', notes: '' }] }
      : d
    ))
    setSaved(false)
  }

  const updateActivity = (dayIdx: number, actIdx: number, field: 'time' | 'notes', value: string) => {
    setDays(prev => prev.map((d, i) => i === dayIdx
      ? { ...d, activities: d.activities.map((a, j) => j === actIdx ? { ...a, [field]: value } : a) }
      : d
    ))
    setSaved(false)
  }

  const removeActivity = (dayIdx: number, actIdx: number) => {
    setDays(prev => prev.map((d, i) => i === dayIdx
      ? { ...d, activities: d.activities.filter((_, j) => j !== actIdx) }
      : d
    ))
    setSaved(false)
  }

  const save = () => {
    if (!currentUser || !name.trim()) return
    if (initial) {
      updateItinerary({ ...initial, name, days })
    } else {
      addItinerary({ id: crypto.randomUUID(), userId: currentUser.id, name, days, createdAt: new Date().toISOString() })
    }
    setSaved(true)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 flex-wrap">
        <input
          type="text"
          value={name}
          onChange={e => { setName(e.target.value); setSaved(false) }}
          placeholder="Itinerary name (e.g. Summer Europe Trip)"
          className="flex-1 min-w-0 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
        />
        <button onClick={save} disabled={!name.trim()} className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-primary-700 transition-colors disabled:opacity-40">
          <Save className="w-4 h-4" />
          {saved ? 'Saved!' : 'Save'}
        </button>
        <button onClick={() => window.print()} className="flex items-center gap-2 bg-gray-100 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors print:hidden">
          <Printer className="w-4 h-4" />
          Print
        </button>
      </div>

      {days.map((day, dayIdx) => (
        <div key={dayIdx} className="border border-gray-200 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between bg-primary-50 px-4 py-3">
            <span className="font-semibold text-primary-700 text-sm">Day {day.day}</span>
            <div className="flex items-center gap-1">
              <button onClick={() => moveDay(dayIdx, -1)} disabled={dayIdx === 0} className="p-1.5 rounded-lg hover:bg-primary-100 disabled:opacity-30">
                <MoveUp className="w-4 h-4 text-primary-600" />
              </button>
              <button onClick={() => moveDay(dayIdx, 1)} disabled={dayIdx === days.length - 1} className="p-1.5 rounded-lg hover:bg-primary-100 disabled:opacity-30">
                <MoveDown className="w-4 h-4 text-primary-600" />
              </button>
              <button onClick={() => removeDay(dayIdx)} className="p-1.5 rounded-lg hover:bg-red-100">
                <Trash2 className="w-4 h-4 text-red-400" />
              </button>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {day.activities.map((act, actIdx) => (
              <div key={actIdx} className="flex gap-2 items-start">
                <input
                  type="time"
                  value={act.time}
                  onChange={e => updateActivity(dayIdx, actIdx, 'time', e.target.value)}
                  className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm w-28 focus:outline-none focus:ring-2 focus:ring-primary-300"
                />
                <input
                  type="text"
                  value={act.notes}
                  onChange={e => updateActivity(dayIdx, actIdx, 'notes', e.target.value)}
                  placeholder="Activity / notes"
                  className="flex-1 border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
                />
                <button onClick={() => removeActivity(dayIdx, actIdx)} className="p-1.5 text-gray-400 hover:text-red-400 mt-0.5">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button onClick={() => addActivity(dayIdx)} className="flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium">
              <Plus className="w-4 h-4" />
              Add Activity
            </button>
          </div>
        </div>
      ))}

      <button onClick={addDay} className="flex items-center gap-2 w-full justify-center border-2 border-dashed border-primary-200 text-primary-600 font-medium py-3 rounded-2xl hover:bg-primary-50 transition-colors text-sm">
        <Plus className="w-4 h-4" />
        Add Day
      </button>
    </div>
  )
}
