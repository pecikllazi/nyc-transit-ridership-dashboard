import { create } from 'zustand'
import type { OverlayType } from '../types'
import { todayIso } from '../utils/formatters'

interface AppState {
  selectedDate: string
  selectedHour: number
  setSelectedDate: (date: string) => void
  setSelectedHour: (hour: number) => void

  selectedStationId: string | null
  setSelectedStationId: (id: string | null) => void

  overlayType: OverlayType
  setOverlayType: (type: OverlayType) => void

  panelOpen: boolean
  setPanelOpen: (open: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  selectedDate: todayIso(),
  selectedHour: new Date().getHours(),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSelectedHour: (hour) => set({ selectedHour: hour }),

  selectedStationId: null,
  setSelectedStationId: (id) => set({ selectedStationId: id }),

  overlayType: 'markers',
  setOverlayType: (type) => set({ overlayType: type }),

  panelOpen: true,
  setPanelOpen: (open) => set({ panelOpen: open }),
}))
