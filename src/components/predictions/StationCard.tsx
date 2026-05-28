import type { PredictionPoint, StationFeature } from '../../types'
import { ConfidenceBadge } from '../shared/ConfidenceBadge'
import { TrendSparkline } from './TrendSparkline'
import { useAppStore } from '../../store/useAppStore'
import { formatInt } from '../../utils/formatters'
import { getPredictionColour } from '../map/colourScale'

interface Props {
  station: StationFeature
  prediction: PredictionPoint
  maxRidership: number
}

export function StationCard({ station, prediction, maxRidership }: Props) {
  const selectedStationId = useAppStore((s) => s.selectedStationId)
  const setSelectedStationId = useAppStore((s) => s.setSelectedStationId)
  const colour = getPredictionColour(prediction.yhat, maxRidership)
  const isSelected = selectedStationId === station.properties.station_id

  return (
    <button
      type="button"
      onClick={() =>
        setSelectedStationId(
          isSelected ? null : station.properties.station_id,
        )
      }
      className={`w-full text-left rounded-lg border px-3 py-2.5 transition flex flex-col gap-1.5 ${
        isSelected
          ? 'border-blue-500 bg-slate-800/80'
          : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-800/60'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
            style={{ background: colour }}
          />
          <span className="font-medium text-sm text-slate-100 truncate">
            {station.properties.name}
          </span>
        </div>
        <ConfidenceBadge
          lower={prediction.yhat_lower}
          upper={prediction.yhat_upper}
        />
      </div>
      <div className="text-xs text-slate-400">{station.properties.line}</div>
      <div className="flex items-end justify-between gap-3">
        <div className="text-2xl font-semibold text-slate-50 tabular-nums">
          {formatInt(prediction.yhat)}
          <span className="text-xs font-normal text-slate-400 ml-1">
            riders
          </span>
        </div>
        <div className="flex-1 max-w-[120px]">
          <TrendSparkline stationId={station.properties.station_id} />
        </div>
      </div>
    </button>
  )
}
