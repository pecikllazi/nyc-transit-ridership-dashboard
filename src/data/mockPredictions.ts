import type {
  PredictionPoint,
  PredictionsResponse,
  StationHistoryResponse,
} from '../types'
import { mockStations } from './mockStations'

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

function hashString(input: string): number {
  let h = 0
  for (let i = 0; i < input.length; i++) {
    h = (h << 5) - h + input.charCodeAt(i)
    h |= 0
  }
  return Math.abs(h)
}

function hourProfile(hour: number): number {
  // Typical subway demand curve: morning peak 7-9, evening peak 16-19, low at 2-4
  const table = [
    0.15, 0.08, 0.05, 0.04, 0.06, 0.15, 0.35, 0.78,
    1.0, 0.92, 0.55, 0.45, 0.5, 0.52, 0.55, 0.7,
    0.9, 0.98, 0.88, 0.72, 0.55, 0.42, 0.3, 0.22,
  ]
  return table[hour] ?? 0.3
}

function weekdayFactor(date: string): number {
  const d = new Date(date + 'T00:00:00')
  const day = d.getDay()
  if (day === 0) return 0.55
  if (day === 6) return 0.7
  return 1.0
}

export function buildMockPredictions(
  date: string,
  hour: number,
): PredictionsResponse {
  const profile = hourProfile(hour)
  const weekFactor = weekdayFactor(date)
  const dateSeed = hashString(date)

  const predictions: PredictionPoint[] = mockStations.features.map((f) => {
    const base = 800 + (hashString(f.properties.station_id) % 1200)
    const rand = seededRandom(dateSeed + hashString(f.properties.station_id) + hour)
    const noise = 0.75 + rand() * 0.5
    const yhat = base * profile * weekFactor * noise
    const spread = yhat * (0.1 + rand() * 0.1)
    return {
      station_id: f.properties.station_id,
      yhat,
      yhat_lower: Math.max(0, yhat - spread),
      yhat_upper: yhat + spread,
    }
  })

  return { date, hour, predictions }
}

export function buildMockHistory(
  stationId: string,
  hour: number,
  days = 30,
): StationHistoryResponse {
  const today = new Date()
  const history = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    const isoDate = d.toISOString().slice(0, 10)
    const profile = hourProfile(hour)
    const weekFactor = weekdayFactor(isoDate)
    const base = 800 + (hashString(stationId) % 1200)
    const rand = seededRandom(hashString(isoDate) + hashString(stationId) + hour)
    const noise = 0.75 + rand() * 0.5
    history.push({
      date: isoDate,
      hour,
      ridership: Math.round(base * profile * weekFactor * noise),
    })
  }
  return { station_id: stationId, history }
}
