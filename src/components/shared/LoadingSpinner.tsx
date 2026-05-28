interface Props {
  message?: string
}

export function LoadingSpinner({ message }: Props) {
  return (
    <div className="flex items-center gap-2 text-slate-300 text-sm">
      <span className="inline-block h-3 w-3 rounded-full border-2 border-slate-500 border-t-transparent animate-spin" />
      <span>{message ?? 'Loading…'}</span>
    </div>
  )
}
