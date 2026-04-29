export default function InputCard({ title, children }) {
  return (
    <div className="rounded-xl bg-[#1e293b] p-5">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        {title}
      </h2>
      {children}
    </div>
  )
}
