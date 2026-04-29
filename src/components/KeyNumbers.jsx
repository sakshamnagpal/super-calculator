const fmtDollars = (n) => '$' + Math.round(n).toLocaleString('en-AU')

export default function KeyNumbers({ projectedBalance, realBalance, yearsToRetirement }) {
  const estimatedAnnualDrawdown = projectedBalance / 25

  return (
    <div className="rounded-xl bg-[#1e293b] p-5">
      <h2 className="mb-5 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Projected at Retirement
      </h2>

      <div className="mb-5">
        <p className="mb-1 text-xs text-slate-500">Projected balance (nominal)</p>
        <p className="text-4xl font-bold leading-none tracking-tight text-amber-400">
          {fmtDollars(projectedBalance)}
        </p>
      </div>

      <div className="mb-6">
        <p className="mb-1 text-xs text-slate-500">Projected balance (today's dollars)</p>
        <p className="text-2xl font-semibold tracking-tight text-slate-200">
          {fmtDollars(realBalance)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-slate-700/50 pt-5">
        <div>
          <p className="mb-1 text-xs text-slate-500">Years until retirement</p>
          <p className="text-3xl font-bold text-slate-100">{yearsToRetirement}</p>
        </div>
        <div>
          <p className="mb-1 text-xs text-slate-500">Est. annual drawdown</p>
          <p className="text-xl font-semibold text-slate-100">{fmtDollars(estimatedAnnualDrawdown)}</p>
          <p className="mt-0.5 text-xs text-slate-500">4% rule (25× multiple)</p>
        </div>
      </div>
    </div>
  )
}
