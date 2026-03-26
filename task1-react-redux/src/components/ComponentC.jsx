import { useSelector } from 'react-redux'

/**
 * ComponentC – Display component.
 * Responsibilities:
 *  - Reads currentValue from Redux store and displays it
 *  - Reads history array from Redux store and shows a timestamped list
 *  - No local state — purely driven by Redux
 */
export default function ComponentC() {
  const currentValue = useSelector((state) => state.input.currentValue)
  const history = useSelector((state) => state.input.history)

  return (
    <div className="glass-card p-6 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <span className="w-7 h-7 rounded-lg bg-pink-500/20 border border-pink-400/30 flex items-center justify-center text-pink-300 font-bold text-sm">
          C
        </span>
        <h2 className="text-base font-semibold text-white/90">Display Component</h2>
        <span className="ml-auto badge bg-pink-500/20 text-pink-300 border border-pink-400/20">
          Redux store
        </span>
      </div>

      {/* Live value display */}
      <div className="space-y-2">
        <p className="text-xs text-white/40 uppercase tracking-widest font-medium">
          Current Redux Value
        </p>
        <div className="min-h-[52px] px-4 py-3 rounded-xl bg-white/5 border border-white/10 flex items-center">
          {currentValue ? (
            <p className="text-white font-medium break-all leading-relaxed">{currentValue}</p>
          ) : (
            <p className="text-white/20 italic text-sm">No value in store yet…</p>
          )}
        </div>
      </div>

      {/* History list */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs text-white/40 uppercase tracking-widest font-medium">
            Input History
          </p>
          <span className="badge bg-white/10 text-white/50 border border-white/10">
            {history.length} {history.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {history.length === 0 ? (
          <div className="py-6 text-center text-white/20 text-sm">
            <svg className="w-8 h-8 mx-auto mb-2 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            No history yet
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {/* Newest first */}
            {[...history].reverse().map((entry, index) => (
              <div key={entry.id} className="history-item">
                {/* Index badge */}
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold bg-purple-500/20 text-purple-300 flex-shrink-0">
                  {history.length - index}
                </span>

                {/* Value */}
                <span className="flex-1 text-sm text-white/80 truncate">
                  {entry.value}
                </span>

                {/* Timestamp */}
                <span className="text-xs text-white/30 font-mono flex-shrink-0">
                  {entry.timestamp}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
