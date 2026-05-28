import { useAppStore } from '../../store/useAppStore'
import { todayIso } from '../../utils/formatters'

export function DatePicker() {
  const selectedDate = useAppStore((s) => s.selectedDate)
  const setSelectedDate = useAppStore((s) => s.setSelectedDate)

  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs uppercase tracking-wide text-slate-400">Date</span>
      <input
        type="date"
        value={selectedDate}
        min="2018-01-01"
        max={todayIso()}
        onChange={(e) => setSelectedDate(e.target.value)}
        className="bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500"
      />
    </label>
  )
}
