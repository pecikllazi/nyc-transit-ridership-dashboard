import { useMemo } from 'react'
import { useStations } from '../../hooks/useStations'
import { usePredictions } from '../../hooks/usePredictions'
import { StationMarker } from './StationMarker'
import type { PredictionPoint } from '../../types'

export function StationLayer() {
  const { data: stations } = useStations()
  const { data: predictionsResp } = usePredictions()

  const predictionsByStation = useMemo(() => {
    const map = new Map<string, PredictionPoint>()
    predictionsResp?.predictions.forEach((p) => map.set(p.station_id, p))
    return map
  }, [predictionsResp])

  const maxRidership = useMemo(() => {
    if (!predictionsResp?.predictions.length) return 0
    return predictionsResp.predictions.reduce(
      (m, p) => (p.yhat > m ? p.yhat : m),
      0,
    )
  }, [predictionsResp])

  if (!stations) return null

  return (
    <>
      {stations.features.map((station) => (
        <StationMarker
          key={station.properties.station_id}
          station={station}
          prediction={predictionsByStation.get(station.properties.station_id)}
          maxRidership={maxRidership}
        />
      ))}
    </>
  )
}
