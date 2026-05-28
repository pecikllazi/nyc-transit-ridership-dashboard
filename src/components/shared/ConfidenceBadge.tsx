import { formatInt } from '../../utils/formatters'

interface Props {
  lower: number
  upper: number
}

export function ConfidenceBadge({ lower, upper }: Props) {
  return (
    <span className="text-[11px] bg-blue-500/15 text-blue-300 px-2 py-0.5 rounded-full whitespace-nowrap">
      {formatInt(lower)}–{formatInt(upper)}
    </span>
  )
}
