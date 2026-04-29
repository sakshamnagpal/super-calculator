const fmtDollars = (n) => '$' + Math.abs(Math.round(n)).toLocaleString('en-AU')

export default function ComparisonSummary({ baselineBalance, altBalance }) {
  const diff = altBalance - baselineBalance
  const isPositive = diff >= 0

  return (
    <div className="rounded-xl bg-[#1e293b] p-5 text-center">
      <p className="mb-1.5 text-xs text-slate-500">Comparison summary</p>
      <p className={`text-lg font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        Alternative scenario is {fmtDollars(diff)} {isPositive ? 'better' : 'worse'} at retirement
      </p>
    </div>
  )
}
