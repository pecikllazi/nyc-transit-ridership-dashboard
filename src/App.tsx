import { useState } from 'react'
import { AppMap } from './components/map/MapContainer'
import { ControlsPanel } from './components/controls/ControlsPanel'
import { PredictionPanel } from './components/predictions/PredictionPanel'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-950 text-slate-100">
      <AppMap />

      <header className="pointer-events-none absolute top-0 inset-x-0 z-[1000] flex justify-between items-start p-4">
        <div className="pointer-events-auto rounded-lg bg-slate-900/90 backdrop-blur border border-white/10 shadow-lg px-4 py-2.5">
          <div className="text-[10px] uppercase tracking-widest text-blue-400 font-medium">
            NYC Transit
          </div>
          <div className="text-base font-semibold text-slate-50 leading-tight">
            Ridership Prediction Dashboard
          </div>
          <div className="text-[11px] text-slate-400 mt-0.5">
            Pick a date and hour — see predicted demand at every station.
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen((v) => !v)}
          className="pointer-events-auto rounded-md bg-slate-900/90 backdrop-blur border border-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-slate-800"
        >
          {sidebarOpen ? 'Hide panel' : 'Show panel'}
        </button>
      </header>

      <aside
        className={`absolute top-24 right-4 bottom-4 z-[1000] w-[360px] max-w-[92vw] flex flex-col gap-4 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-[110%]'
        }`}
      >
        <div className="rounded-lg bg-slate-900/90 backdrop-blur border border-white/10 shadow-lg p-4">
          <ControlsPanel />
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto rounded-lg bg-slate-900/90 backdrop-blur border border-white/10 shadow-lg p-4">
          <PredictionPanel />
        </div>
      </aside>
    </div>
  )
}
