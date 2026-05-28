import { DatePicker } from './DatePicker'
import { TimeSlider } from './TimeSlider'

export function ControlsPanel() {
  return (
    <div className="flex flex-col gap-4">
      <DatePicker />
      <TimeSlider />
    </div>
  )
}
