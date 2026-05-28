import { useAppStore } from '../../store/useAppStore'
import { formatHour, isPeakHour } from '../../utils/formatters'

export function TimeSlider() {
  const selectedHour = useAppStore((s) => s.selectedHour)
  const setSelectedHour = useAppStore((s) => s.setSelectedHour)
  const peak = isPeakHour(selectedHour)

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wide text-slate-400">
          Time
        </span>
        <span
          className={`text-sm font-medium tabular-nums ${
            peak ? 'text-orange-300' : 'text-slate-100'
          }`}
        >
          {formatHour(selectedHour)}
          {peak && (
            <span className="ml-2 text-[10px] uppercase tracking-wider text-orange-400 bg-orange-500/15 px-1.5 py-0.5 rounded">
              Peak
            </span>
          )}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={23}
        step={1}
        value={selectedHour}
        onChange={(e) => setSelectedHour(Number(e.target.value))}
        className="w-full accent-blue-500"
      />
      <div className="flex justify-between text-[10px] text-slate-500">
        <span>12 AM</span>
        <span>6 AM</span>
        <span>12 PM</span>
        <span>6 PM</span>
        <span>11 PM</span>
      </div>
    </div>
  )
}
