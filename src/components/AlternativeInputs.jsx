function FieldRow({ label, error, children }) {
  return (
    <div className="mb-3 last:mb-0">
      <label className="mb-1 block text-xs font-medium text-slate-300">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  )
}

function DollarInput({ value, onChange, onBlur, hasError }) {
  return (
    <div className={`flex items-center rounded-lg border bg-[#0f172a] px-2.5 ${
      hasError
        ? 'border-red-500/60 focus-within:border-red-500/80'
        : 'border-slate-700 focus-within:border-amber-500/50'
    }`}>
      <span className="select-none text-xs text-slate-500">$</span>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={onBlur}
        className="flex-1 bg-transparent py-2 pl-1.5 text-xs text-slate-100 outline-none"
      />
    </div>
  )
}

function PercentInput({ value, onChange, onBlur, hasError }) {
  return (
    <div className={`flex items-center rounded-lg border bg-[#0f172a] px-2.5 ${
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
        className="flex-1 bg-transparent py-2 text-xs text-slate-100 outline-none"
      />
      <span className="select-none text-xs text-slate-500">%</span>
    </div>
  )
}

export default function AlternativeInputs({ inputs, errors, onInputChange, onBlur }) {
  return (
    <div className="mb-5 border-b border-slate-700/50 pb-5">
      <p className="mb-3 text-xs text-slate-500">Adjust to create your alternative scenario</p>
      <FieldRow label="Salary sacrifice (per year)" error={errors.salarySacrifice}>
        <DollarInput
          value={inputs.salarySacrifice}
          onChange={onInputChange('salarySacrifice')}
          onBlur={onBlur('salarySacrifice')}
          hasError={!!errors.salarySacrifice}
        />
      </FieldRow>
      <FieldRow label="Non-concessional contributions (per year)" error={errors.nonConcessionalContributions}>
        <DollarInput
          value={inputs.nonConcessionalContributions}
          onChange={onInputChange('nonConcessionalContributions')}
          onBlur={onBlur('nonConcessionalContributions')}
          hasError={!!errors.nonConcessionalContributions}
        />
      </FieldRow>
      <FieldRow label="Annual investment return" error={errors.investmentReturnRate}>
        <PercentInput
          value={inputs.investmentReturnRate}
          onChange={onInputChange('investmentReturnRate')}
          onBlur={onBlur('investmentReturnRate')}
          hasError={!!errors.investmentReturnRate}
        />
      </FieldRow>
      <FieldRow label="Annual fee rate" error={errors.annualFeeRate}>
        <PercentInput
          value={inputs.annualFeeRate}
          onChange={onInputChange('annualFeeRate')}
          onBlur={onBlur('annualFeeRate')}
          hasError={!!errors.annualFeeRate}
        />
      </FieldRow>
    </div>
  )
}
