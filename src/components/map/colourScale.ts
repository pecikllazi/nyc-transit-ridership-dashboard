export const RIDERSHIP_BANDS = [
  { threshold: 0.2, colour: '#b7d3f0', label: 'Very Low' },
  { threshold: 0.4, colour: '#5ba8e5', label: 'Low' },
  { threshold: 0.6, colour: '#f5c842', label: 'Medium' },
  { threshold: 0.8, colour: '#f07e24', label: 'High' },
  { threshold: 1.01, colour: '#d63c2d', label: 'Peak' },
] as const

export function getPredictionColour(yhat: number, max: number): string {
  if (!max || max <= 0) return RIDERSHIP_BANDS[0].colour
  const pct = yhat / max
  for (const band of RIDERSHIP_BANDS) {
    if (pct < band.threshold) return band.colour
  }
  return RIDERSHIP_BANDS[RIDERSHIP_BANDS.length - 1].colour
}

export function getPredictionRadius(yhat: number, max: number): number {
  if (!max || max <= 0) return 6
  const pct = Math.min(1, yhat / max)
  return 5 + pct * 9
}
