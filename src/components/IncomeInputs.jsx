import InputCard from './InputCard.jsx'

export default function IncomeInputs({ annualSalary, onAnnualSalaryChange, onAnnualSalaryBlur, errors }) {
  const hasError = !!errors.annualSalary
  return (
    <InputCard title="Income">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-300">
          Annual salary (pre-tax)
        </label>
        <div className={`flex items-center rounded-lg border bg-[#0f172a] px-3 ${
          hasError
            ? 'border-red-500/60 focus-within:border-red-500/80'
            : 'border-slate-700 focus-within:border-amber-500/50'
        }`}>
          <span className="select-none text-sm text-slate-500">$</span>
          <input
            type="text"
            inputMode="numeric"
            value={annualSalary}
            onChange={e => onAnnualSalaryChange(e.target.value)}
            onBlur={onAnnualSalaryBlur}
            className="flex-1 bg-transparent py-2.5 pl-2 text-sm text-slate-100 outline-none"
          />
        </div>
        {hasError && <p className="mt-1.5 text-xs text-red-400">{errors.annualSalary}</p>}
      </div>
    </InputCard>
  )
}
