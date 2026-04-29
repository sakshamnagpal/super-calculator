export default function WarningsPanel({ warnings }) {
  if (!warnings || warnings.length === 0) return null

  return (
    <div className="flex flex-col gap-2">
      {warnings.map((warning, i) => (
        <div
          key={i}
          className="flex items-start gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3"
        >
          <span className="mt-0.5 shrink-0 text-amber-400">⚠</span>
          <p className="text-sm leading-relaxed text-amber-200">{warning}</p>
        </div>
      ))}
    </div>
  )
}
