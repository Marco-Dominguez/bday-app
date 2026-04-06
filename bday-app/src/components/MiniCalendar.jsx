import { useState } from 'react'

export default function MiniCalendar({ onSelect, selected, dark = false }) {
  const today = new Date()
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const monthName = viewDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })

  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)

  const isSelected = (d) => selected && d &&
    selected.getFullYear() === year && selected.getMonth() === month && selected.getDate() === d

  const isPast = (d) => {
    if (!d) return false
    return new Date(year, month, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  }

  const text = dark ? 'text-surface-container' : 'text-on-background'
  const muted = dark ? 'text-surface-container/25' : 'text-outline/30'
  const hover = dark ? 'hover:bg-white/10' : 'hover:bg-outline/10'

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <button onClick={() => setViewDate(new Date(year, month - 1, 1))} className={`w-8 h-8 flex items-center justify-center ${hover} transition-colors`}>
          <span className={`material-symbols-outlined text-base ${text}`}>chevron_left</span>
        </button>
        <span className={`font-label text-[10px] uppercase tracking-widest capitalize ${text}`}>{monthName}</span>
        <button onClick={() => setViewDate(new Date(year, month + 1, 1))} className={`w-8 h-8 flex items-center justify-center ${hover} transition-colors`}>
          <span className={`material-symbols-outlined text-base ${text}`}>chevron_right</span>
        </button>
      </div>
      <div className="grid grid-cols-7 text-center">
        {['D','L','M','M','J','V','S'].map((d, i) => (
          <div key={i} className={`font-label text-[9px] uppercase ${muted} py-1`}>{d}</div>
        ))}
        {days.map((d, i) => (
          <button
            key={i}
            disabled={!d || isPast(d)}
            onClick={() => d && !isPast(d) && onSelect(new Date(year, month, d))}
            className={`aspect-square text-[11px] font-label transition-all ${
              !d ? '' :
              isSelected(d) ? 'bg-primary text-on-primary font-bold' :
              isPast(d) ? `${muted} cursor-not-allowed` :
              `${hover} ${text} cursor-pointer`
            }`}
          >
            {d || ''}
          </button>
        ))}
      </div>
    </div>
  )
}

export function formatDate(date) {
  if (!date) return null
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
}
