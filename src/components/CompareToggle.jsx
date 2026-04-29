export default function CompareToggle({ isOn, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className={`flex w-full items-center justify-between rounded-xl px-5 py-4 transition-colors ring-1 ring-inset ${
        isOn
          ? 'ring-amber-500/40 bg-amber-500/10 text-amber-300'
          : 'ring-slate-700/50 bg-[#1e293b] text-slate-400 hover:ring-slate-600 hover:text-slate-300'
      }`}
    >
      <div className="text-left">
        <p className="text-sm font-medium">Compare scenarios</p>
        <p className={`mt-0.5 text-xs font-normal ${isOn ? 'text-amber-400/70' : 'text-slate-500'}`}>
          See how different contributions affect your outcome
        </p>
      </div>
      <span className={`relative ml-4 inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
        isOn ? 'bg-amber-500' : 'bg-slate-600'
      }`}>
        <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
          isOn ? 'translate-x-[18px]' : 'translate-x-[3px]'
        }`} />
      </span>
    </button>
  )
}
