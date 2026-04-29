import { useState } from 'react'

const fmtDollars = (n) => '$' + Math.round(n).toLocaleString('en-AU')
const fmtDiff = (n) => (n >= 0 ? '+$' : '-$') + Math.abs(Math.round(n)).toLocaleString('en-AU')

export default function YearByYearTable({ yearlyData, altYearlyData = null, comparisonMode = false }) {
  const [isExpanded, setIsExpanded] = useState(false)

  const showComparison = comparisonMode && altYearlyData

  return (
    <div className="overflow-hidden rounded-xl bg-[#1e293b]">
      <button
        onClick={() => setIsExpanded(prev => !prev)}
        className="flex w-full items-center justify-between px-5 py-4 text-sm text-slate-300 transition-colors hover:text-slate-100"
      >
        <span className="font-medium">Year by Year Breakdown</span>
        <span className="text-xs text-slate-500">{isExpanded ? '▲ Hide' : '▼ Show'}</span>
      </button>

      {isExpanded && (
        <div className="overflow-x-auto border-t border-slate-700/50">
          {showComparison ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#0f172a]">
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400">FY Year</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400">Age</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-amber-500/70">Baseline Balance</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-blue-400/70">Alternative Balance</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-400">Difference</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.map((row, i) => {
                  const altRow = altYearlyData[i]
                  const diff = altRow.nominalBalance - row.nominalBalance
                  return (
                    <tr key={row.year} className={i % 2 === 0 ? 'bg-[#1e293b]' : 'bg-[#192130]'}>
                      <td className="px-4 py-2.5 text-xs text-slate-400">FY{row.year}</td>
                      <td className="px-4 py-2.5 text-slate-300">{row.age}</td>
                      <td className="px-4 py-2.5 text-right text-slate-300">{fmtDollars(row.nominalBalance)}</td>
                      <td className="px-4 py-2.5 text-right text-slate-300">{fmtDollars(altRow.nominalBalance)}</td>
                      <td className={`px-4 py-2.5 text-right font-medium ${diff >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {fmtDiff(diff)}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#0f172a]">
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400">FY Year</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-400">Age</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-400">Employer</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-400">Your Contributions</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-400">Investment Return</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-slate-400">Balance</th>
                </tr>
              </thead>
              <tbody>
                {yearlyData.map((row, i) => {
                  const yourConcessional = Math.max(0, row.concessionalContributions - row.employerContribution)
                  const yourContributions = yourConcessional + row.nonConcessionalContributions
                  return (
                    <tr key={row.year} className={i % 2 === 0 ? 'bg-[#1e293b]' : 'bg-[#192130]'}>
                      <td className="px-4 py-2.5 text-xs text-slate-400">FY{row.year}</td>
                      <td className="px-4 py-2.5 text-slate-300">{row.age}</td>
                      <td className="px-4 py-2.5 text-right text-slate-300">{fmtDollars(row.employerContribution)}</td>
                      <td className="px-4 py-2.5 text-right text-slate-300">{fmtDollars(yourContributions)}</td>
                      <td className="px-4 py-2.5 text-right text-slate-300">{fmtDollars(row.investmentReturn)}</td>
                      <td className="px-4 py-2.5 text-right font-medium text-slate-100">{fmtDollars(row.nominalBalance)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  )
}
