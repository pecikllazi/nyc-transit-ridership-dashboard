interface Props {
  message: string
  onRetry?: () => void
}

export function ErrorBanner({ message, onRetry }: Props) {
  return (
    <div className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-200 flex items-start justify-between gap-3">
      <span>{message}</span>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="shrink-0 rounded border border-red-400/50 px-2 py-0.5 text-xs text-red-100 hover:bg-red-500/20"
        >
          Retry
        </button>
      )}
    </div>
  )
}
