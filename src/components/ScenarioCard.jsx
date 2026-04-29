const fmtDollars = (n) => '$' + Math.round(n).toLocaleString('en-AU')

export default function ScenarioCard({ projection }) {
  if (!projection) return null

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-1 text-xs text-slate-500">Projected (nominal)</p>
        <p className="text-2xl font-bold leading-none tracking-tight text-amber-400">
          {fmtDollars(projection.projectedBalance)}
        </p>
      </div>
      <div>
        <p className="mb-1 text-xs text-slate-500">Real (today's dollars)</p>
        <p className="text-lg font-semibold text-slate-200">
          {fmtDollars(projection.realBalance)}
        </p>
      </div>
      <div>
        <p className="mb-1 text-xs text-slate-500">Est. annual drawdown</p>
        <p className="text-base font-semibold text-slate-100">
          {fmtDollars(projection.projectedBalance / 25)}
        </p>
        <p className="mt-0.5 text-xs text-slate-500">4% rule (25× multiple)</p>
      </div>
    </div>
  )
}
