import { apiClient, USE_MOCK_DATA } from './client'
import type { StationsResponse, StationHistoryResponse } from '../types'
import { mockStations } from '../data/mockStations'
import { buildMockHistory } from '../data/mockPredictions'

export async function fetchStations(): Promise<StationsResponse> {
  if (USE_MOCK_DATA) {
    await new Promise((r) => setTimeout(r, 200))
    return mockStations
  }
  const { data } = await apiClient.get<StationsResponse>('/stations')
  return data
}

export async function fetchStationHistory(
  stationId: string,
  hour: number,
  days = 30,
): Promise<StationHistoryResponse> {
  if (USE_MOCK_DATA) {
    await new Promise((r) => setTimeout(r, 100))
    return buildMockHistory(stationId, hour, days)
  }
  const { data } = await apiClient.get<StationHistoryResponse>(
    `/stations/${stationId}/history`,
    { params: { days } },
  )
  return data
}
