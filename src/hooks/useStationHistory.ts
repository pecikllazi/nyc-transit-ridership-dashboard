import { useQuery } from '@tanstack/react-query'
import { fetchStationHistory } from '../api/stations'
import { useAppStore } from '../store/useAppStore'

export function useStationHistory(stationId: string | null | undefined, days = 30) {
  const selectedHour = useAppStore((s) => s.selectedHour)

  return useQuery({
    queryKey: ['stationHistory', stationId, selectedHour, days],
    queryFn: () => fetchStationHistory(stationId as string, selectedHour, days),
    staleTime: 10 * 60 * 1000,
    enabled: !!stationId,
  })
}
