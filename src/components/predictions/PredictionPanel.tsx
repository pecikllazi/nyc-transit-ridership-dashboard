import { useMemo } from 'react'
import { useStations } from '../../hooks/useStations'
import { usePredictions } from '../../hooks/usePredictions'
import { StationCard } from './StationCard'
import { LoadingSpinner } from '../shared/LoadingSpinner'
import { ErrorBanner } from '../shared/ErrorBanner'
import { formatHour, formatInt } from '../../utils/formatters'
import { useAppStore } from '../../store/useAppStore'

export function PredictionPanel() {
  const {
    data: stations,
    isLoading: stationsLoading,
    isError: stationsError,
    refetch: refetchStations,
  } = useStations()
  const {
    data: predictionsResp,
    isLoading: predictionsLoading,
    isError: predictionsError,
    refetch: refetchPredictions,
  } = usePredictions()

  const selectedHour = useAppStore((s) => s.selectedHour)
  const selectedDate = useAppStore((s) => s.selectedDate)

  const { ranked, maxRidership, total } = useMemo(() => {
    if (!stations || !predictionsResp)
      return { ranked: [], maxRidership: 0, total: 0 }
    const byId = new Map(
      stations.features.map((s) => [s.properties.station_id, s]),
    )
    const rows = predictionsResp.predictions
      .map((p) => ({ prediction: p, station: byId.get(p.station_id) }))
      .filter(
        (row): row is {
          prediction: (typeof predictionsResp.predictions)[number]
          station: NonNullable<ReturnType<typeof byId.get>>
        } => !!row.station,
      )
      .sort((a, b) => b.prediction.yhat - a.prediction.yhat)
    const max = rows.reduce((m, r) => (r.prediction.yhat > m ? r.prediction.yhat : m), 0)
    const sum = rows.reduce((s, r) => s + r.prediction.yhat, 0)
    return { ranked: rows, maxRidership: max, total: sum }
  }, [stations, predictionsResp])

  if (stationsLoading || predictionsLoading) {
    return (
      <div className="p-4">
        <LoadingSpinner message="Loading predictions…" />
      </div>
    )
  }

  if (stationsError) {
    return (
      <div className="p-4">
        <ErrorBanner
          message="Could not load station list."
          onRetry={() => refetchStations()}
        />
      </div>
    )
  }

  if (predictionsError) {
    return (
      <div className="p-4">
        <ErrorBanner
          message="Could not load predictions for this date/time."
          onRetry={() => refetchPredictions()}
        />
      </div>
    )
  }

  if (!ranked.length) {
    return (
      <div className="p-4 text-sm text-slate-400">
        No predictions available for {selectedDate} at {formatHour(selectedHour)}.
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between px-1">
        <h2 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
          Top stations · {formatHour(selectedHour)}
        </h2>
        <span className="text-xs text-slate-400">
          Total: {formatInt(total)}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        {ranked.slice(0, 25).map(({ station, prediction }) => (
          <StationCard
            key={station.properties.station_id}
            station={station}
            prediction={prediction}
            maxRidership={maxRidership}
          />
        ))}
      </div>
    </div>
  )
}
