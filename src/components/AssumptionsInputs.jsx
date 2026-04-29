import InputCard from './InputCard.jsx'

function FieldRow({ label, hint, error, children }) {
  return (
    <div className="mb-4 last:mb-0">
      <label className="mb-1 block text-sm font-medium text-slate-300">{label}</label>
      {hint && <p className="mb-1.5 text-xs text-slate-500">{hint}</p>}
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}

function PercentInput({ value, onChange, onBlur, hasError }) {
  return (
    <div className={`flex items-center rounded-lg border bg-[#0f172a] px-3 ${
      hasError
        ? 'border-red-500/60 focus-within:border-red-500/80'
        : 'border-slate-700 focus-within:border-amber-500/50'
    }`}>
      <input
        type="text"
        inputMode="decimal"
        value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={onBlur}
        className="flex-1 bg-transparent py-2.5 text-sm text-slate-100 outline-none"
      />
      <span className="select-none text-sm text-slate-500">%</span>
    </div>
  )
}

export default function AssumptionsInputs({
  investmentReturnRate, inflationRate, annualFeeRate,
  onInvestmentReturnRateChange, onInflationRateChange, onAnnualFeeRateChange,
  onInvestmentReturnRateBlur, onInflationRateBlur, onAnnualFeeRateBlur,
  errors,
}) {
  return (
    <InputCard title="Assumptions">
      <FieldRow label="Annual investment return" hint="Historical average for balanced funds: ~7%" error={errors.investmentReturnRate}>
        <PercentInput
          value={investmentReturnRate}
          onChange={onInvestmentReturnRateChange}
          onBlur={onInvestmentReturnRateBlur}
          hasError={!!errors.investmentReturnRate}
        />
      </FieldRow>
      <FieldRow label="Inflation rate" hint="RBA target range: 2–3%" error={errors.inflationRate}>
        <PercentInput
          value={inflationRate}
          onChange={onInflationRateChange}
          onBlur={onInflationRateBlur}
          hasError={!!errors.inflationRate}
        />
      </FieldRow>
      <FieldRow label="Annual fee rate" hint="Total fund fees including admin and investment costs" error={errors.annualFeeRate}>
        <PercentInput
          value={annualFeeRate}
          onChange={onAnnualFeeRateChange}
          onBlur={onAnnualFeeRateBlur}
          hasError={!!errors.annualFeeRate}
        />
      </FieldRow>
    </InputCard>
  )
}
