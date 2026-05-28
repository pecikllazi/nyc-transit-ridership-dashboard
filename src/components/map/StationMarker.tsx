import { CircleMarker, Popup } from 'react-leaflet'
import type { PredictionPoint, StationFeature } from '../../types'
import { toLeafletLatLng } from '../../utils/coordinates'
import { formatInt } from '../../utils/formatters'
import { getPredictionColour, getPredictionRadius } from './colourScale'
import { useAppStore } from '../../store/useAppStore'

interface Props {
  station: StationFeature
  prediction: PredictionPoint | undefined
  maxRidership: number
}

export function StationMarker({ station, prediction, maxRidership }: Props) {
  const setSelectedStationId = useAppStore((s) => s.setSelectedStationId)
  const selectedStationId = useAppStore((s) => s.selectedStationId)

  const position = toLeafletLatLng(station.geometry.coordinates)
  const yhat = prediction?.yhat ?? 0
  const colour = prediction ? getPredictionColour(yhat, maxRidership) : '#475569'
  const radius = prediction ? getPredictionRadius(yhat, maxRidership) : 5
  const isSelected = selectedStationId === station.properties.station_id

  return (
    <CircleMarker
      center={position}
      radius={radius}
      pathOptions={{
        fillColor: colour,
        fillOpacity: 0.85,
        color: isSelected ? '#fff' : 'rgba(255,255,255,0.65)',
        weight: isSelected ? 2.5 : 1.25,
      }}
      eventHandlers={{
        click: () => setSelectedStationId(station.properties.station_id),
      }}
    >
      <Popup>
        <div className="font-semibold text-slate-900">
          {station.properties.name}
        </div>
        <div className="text-slate-600 text-xs mb-1">
          {station.properties.line}
        </div>
        {prediction ? (
          <>
            <div className="text-slate-800">
              Predicted: <strong>{formatInt(yhat)}</strong> riders
            </div>
            <div className="text-slate-500 text-xs">
              Range: {formatInt(prediction.yhat_lower)}–
              {formatInt(prediction.yhat_upper)}
            </div>
          </>
        ) : (
          <div className="text-slate-500 text-xs">No prediction available</div>
        )}
      </Popup>
    </CircleMarker>
  )
}
