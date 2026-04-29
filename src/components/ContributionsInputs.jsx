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

function DollarInput({ value, onChange, onBlur, hasError }) {
  return (
    <div className={`flex items-center rounded-lg border bg-[#0f172a] px-3 ${
      hasError
        ? 'border-red-500/60 focus-within:border-red-500/80'
        : 'border-slate-700 focus-within:border-amber-500/50'
    }`}>
      <span className="select-none text-sm text-slate-500">$</span>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={onBlur}
        className="flex-1 bg-transparent py-2.5 pl-2 text-sm text-slate-100 outline-none"
      />
    </div>
  )
}

export default function ContributionsInputs({
  employerSGRate, salarySacrifice, nonConcessionalContributions,
  onSalarySacrificeChange, onNonConcessionalContributionsChange,
  onSalarySacrificeBlur, onNonConcessionalContributionsBlur,
  errors,
}) {
  return (
    <InputCard title="Contributions">
      <FieldRow
        label="Employer SG rate"
        hint="Set by law — 11.5% for FY2024-25, rising to 12% from 1 July 2025."
      >
        <div className="flex items-center rounded-lg border border-slate-700/40 bg-[#0f172a]/50 px-3">
          <input
            type="text"
            readOnly
            value={(employerSGRate * 100).toFixed(1)}
            className="flex-1 bg-transparent py-2.5 text-sm text-slate-400 outline-none cursor-default"
          />
          <span className="select-none text-sm text-slate-500">%</span>
        </div>
      </FieldRow>
      <FieldRow label="Voluntary salary sacrifice (per year)" error={errors.salarySacrifice}>
        <DollarInput
          value={salarySacrifice}
          onChange={onSalarySacrificeChange}
          onBlur={onSalarySacrificeBlur}
          hasError={!!errors.salarySacrifice}
        />
      </FieldRow>
      <FieldRow label="Non-concessional contributions (per year)" error={errors.nonConcessionalContributions}>
        <DollarInput
          value={nonConcessionalContributions}
          onChange={onNonConcessionalContributionsChange}
          onBlur={onNonConcessionalContributionsBlur}
          hasError={!!errors.nonConcessionalContributions}
        />
      </FieldRow>
    </InputCard>
  )
}
