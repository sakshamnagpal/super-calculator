import InputCard from './InputCard.jsx'

function FieldRow({ label, error, children }) {
  return (
    <div className="mb-4 last:mb-0">
      <label className="mb-1.5 block text-sm font-medium text-slate-300">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}

function NumberInput({ value, onChange, onBlur, hasError }) {
  return (
    <input
      type="text"
      inputMode="numeric"
      value={value}
      onChange={e => onChange(e.target.value)}
      onBlur={onBlur}
      className={`w-full rounded-lg border bg-[#0f172a] px-3 py-2.5 text-sm text-slate-100 outline-none ${
        hasError
          ? 'border-red-500/60 focus:border-red-500/80'
          : 'border-slate-700 focus:border-amber-500/50'
      }`}
    />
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

export default function PersonalDetailsInputs({
  currentAge, retirementAge, currentBalance,
  onCurrentAgeChange, onRetirementAgeChange, onCurrentBalanceChange,
  onCurrentAgeBlur, onRetirementAgeBlur, onCurrentBalanceBlur,
  errors,
}) {
  return (
    <InputCard title="Personal Details">
      <FieldRow label="Current age" error={errors.currentAge}>
        <NumberInput
          value={currentAge}
          onChange={onCurrentAgeChange}
          onBlur={onCurrentAgeBlur}
          hasError={!!errors.currentAge}
        />
      </FieldRow>
      <FieldRow label="Intended retirement age" error={errors.retirementAge}>
        <NumberInput
          value={retirementAge}
          onChange={onRetirementAgeChange}
          onBlur={onRetirementAgeBlur}
          hasError={!!errors.retirementAge}
        />
      </FieldRow>
      <FieldRow label="Current super balance" error={errors.currentBalance}>
        <DollarInput
          value={currentBalance}
          onChange={onCurrentBalanceChange}
          onBlur={onCurrentBalanceBlur}
          hasError={!!errors.currentBalance}
        />
      </FieldRow>
    </InputCard>
  )
}
