import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts'
import { useStationHistory } from '../../hooks/useStationHistory'
import { formatInt } from '../../utils/formatters'

interface Props {
  stationId: string
}

export function TrendSparkline({ stationId }: Props) {
  const { data, isLoading } = useStationHistory(stationId, 7)

  if (isLoading || !data) {
    return <div className="h-10 bg-slate-800/60 rounded animate-pulse" />
  }

  return (
    <div className="h-10 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data.history.slice(-7)}>
          <Line
            type="monotone"
            dataKey="ridership"
            dot={false}
            stroke="#60a5fa"
            strokeWidth={1.5}
          />
          <Tooltip
            contentStyle={{
              background: '#0f172a',
              border: '1px solid #334155',
              borderRadius: 6,
              fontSize: 12,
            }}
            labelStyle={{ color: '#94a3b8' }}
            formatter={(v: number) => [formatInt(v), 'Riders']}
            labelFormatter={(_, p) => p?.[0]?.payload?.date ?? ''}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
