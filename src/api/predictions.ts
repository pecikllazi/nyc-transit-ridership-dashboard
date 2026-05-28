import { apiClient, USE_MOCK_DATA } from './client'
import type { PredictionsResponse } from '../types'
import { buildMockPredictions } from '../data/mockPredictions'

export interface FetchPredictionsParams {
  date: string
  hour: number
  stationId?: string
}

export async function fetchPredictions({
  date,
  hour,
  stationId,
}: FetchPredictionsParams): Promise<PredictionsResponse> {
  if (USE_MOCK_DATA) {
    await new Promise((r) => setTimeout(r, 300))
    const full = buildMockPredictions(date, hour)
    if (stationId) {
      return {
        ...full,
        predictions: full.predictions.filter((p) => p.station_id === stationId),
      }
    }
    return full
  }

  const { data } = await apiClient.get<PredictionsResponse>('/predictions', {
    params: {
      date,
      hour,
      ...(stationId ? { station_id: stationId } : {}),
    },
  })
  return data
}
