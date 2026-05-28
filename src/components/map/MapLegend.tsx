import { RIDERSHIP_BANDS } from './colourScale'

export function MapLegend() {
  return (
    <div className="pointer-events-auto absolute bottom-6 left-6 z-[1000] rounded-lg bg-slate-900/90 backdrop-blur px-3 py-2.5 shadow-lg border border-white/10 text-xs text-slate-200">
      <div className="font-medium text-slate-100 mb-1.5">
        Predicted ridership
      </div>
      <div className="flex items-center gap-1">
        {RIDERSHIP_BANDS.map((b) => (
          <div
            key={b.colour}
            className="h-2 w-8"
            style={{ background: b.colour }}
            title={b.label}
          />
        ))}
      </div>
      <div className="flex justify-between mt-1 text-[10px] text-slate-400">
        <span>Low</span>
        <span>Peak</span>
      </div>
    </div>
  )
}
