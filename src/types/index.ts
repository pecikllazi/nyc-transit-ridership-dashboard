export interface PredictionPoint {
  station_id: string
  yhat: number
  yhat_lower: number
  yhat_upper: number
}

export interface PredictionsResponse {
  date: string
  hour: number
  predictions: PredictionPoint[]
}

export interface StationProperties {
  station_id: string
  name: string
  line: string
}

export interface StationFeature {
  type: 'Feature'
  geometry: {
    type: 'Point'
    coordinates: [number, number]
  }
  properties: StationProperties
}

export interface StationsResponse {
  type: 'FeatureCollection'
  features: StationFeature[]
}

export interface HistoryPoint {
  date: string
  hour: number
  ridership: number
}

export interface StationHistoryResponse {
  station_id: string
  history: HistoryPoint[]
}

export type OverlayType = 'markers' | 'heat'
