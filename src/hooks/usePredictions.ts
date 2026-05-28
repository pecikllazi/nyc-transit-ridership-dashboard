import { useQuery } from '@tanstack/react-query'
import { fetchPredictions } from '../api/predictions'
import { useAppStore } from '../store/useAppStore'

export function usePredictions() {
  const selectedDate = useAppStore((s) => s.selectedDate)
  const selectedHour = useAppStore((s) => s.selectedHour)

  return useQuery({
    queryKey: ['predictions', selectedDate, selectedHour],
    queryFn: () => fetchPredictions({ date: selectedDate, hour: selectedHour }),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    enabled: !!selectedDate,
  })
}
