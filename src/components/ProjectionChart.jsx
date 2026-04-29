import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler)

const fmtShort = (n) => {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`
  return `$${n}`
}

const fmtFull = (n) => '$' + Math.round(n).toLocaleString('en-AU')

const AMBER = '#f59e0b'
const BLUE = '#60a5fa'

export default function ProjectionChart({ yearlyData, altYearlyData = null, comparisonMode = false }) {
  const labels = yearlyData.map(d => String(d.age))

  const datasets = comparisonMode && altYearlyData ? [
    {
      label: 'Baseline nominal',
      data: yearlyData.map(d => d.nominalBalance),
      borderColor: AMBER,
      backgroundColor: 'rgba(245, 158, 11, 0.06)',
      borderWidth: 2.5,
      pointRadius: 0,
      tension: 0.3,
      fill: false,
      borderDash: [],
    },
    {
      label: 'Baseline real',
      data: yearlyData.map(d => d.balance),
      borderColor: AMBER,
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      pointRadius: 0,
      tension: 0.3,
      fill: false,
      borderDash: [6, 4],
    },
    {
      label: 'Alternative nominal',
      data: altYearlyData.map(d => d.nominalBalance),
      borderColor: BLUE,
      backgroundColor: 'rgba(96, 165, 250, 0.06)',
      borderWidth: 2.5,
      pointRadius: 0,
      tension: 0.3,
      fill: false,
      borderDash: [],
    },
    {
      label: 'Alternative real',
      data: altYearlyData.map(d => d.balance),
      borderColor: BLUE,
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      pointRadius: 0,
      tension: 0.3,
      fill: false,
      borderDash: [6, 4],
    },
  ] : [
    {
      label: 'Nominal balance',
      data: yearlyData.map(d => d.nominalBalance),
      borderColor: AMBER,
      backgroundColor: 'rgba(245, 158, 11, 0.08)',
      borderWidth: 2.5,
      pointRadius: 0,
      tension: 0.3,
      fill: true,
      borderDash: [],
    },
    {
      label: 'Real balance (inflation-adjusted)',
      data: yearlyData.map(d => d.balance),
      borderColor: AMBER,
      backgroundColor: 'transparent',
      borderWidth: 1.5,
      pointRadius: 0,
      tension: 0.3,
      fill: false,
      borderDash: [6, 4],
    },
  ]

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        labels: {
          color: '#94a3b8',
          font: { size: 12, family: 'Inter' },
          boxWidth: 20,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleColor: '#cbd5e1',
        bodyColor: '#94a3b8',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          title: (items) => `Age ${items[0].label}`,
          label: (ctx) => ` ${ctx.dataset.label}: ${fmtFull(ctx.parsed.y)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(51, 65, 85, 0.4)' },
        ticks: { color: '#64748b', font: { size: 11 } },
        title: { display: true, text: 'Age', color: '#64748b', font: { size: 12 } },
      },
      y: {
        grid: { color: 'rgba(51, 65, 85, 0.4)' },
        ticks: {
          color: '#64748b',
          font: { size: 11 },
          callback: (value) => fmtShort(value),
        },
        title: { display: true, text: 'Balance (AUD)', color: '#64748b', font: { size: 12 } },
      },
    },
  }

  return (
    <div className="rounded-xl bg-[#1e293b] p-5">
      <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Balance Projection
      </h2>
      <Line data={{ labels, datasets }} options={options} />
    </div>
  )
}
