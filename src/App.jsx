import { useState, useMemo } from 'react'
import { getSGRate, projectBalance, getWarnings } from './superRules.js'
import PersonalDetailsInputs from './components/PersonalDetailsInputs.jsx'
import IncomeInputs from './components/IncomeInputs.jsx'
import ContributionsInputs from './components/ContributionsInputs.jsx'
import AssumptionsInputs from './components/AssumptionsInputs.jsx'
import KeyNumbers from './components/KeyNumbers.jsx'
import WarningsPanel from './components/WarningsPanel.jsx'
import ProjectionChart from './components/ProjectionChart.jsx'
import YearByYearTable from './components/YearByYearTable.jsx'
import CompareToggle from './components/CompareToggle.jsx'
import ScenarioCard from './components/ScenarioCard.jsx'
import AlternativeInputs from './components/AlternativeInputs.jsx'
import ComparisonSummary from './components/ComparisonSummary.jsx'

// FY year = calendar year in which the FY ends (e.g. FY2025-26 ends June 2026 → year 2026)
const now = new Date()
const currentFYYear = now.getMonth() < 6 ? now.getFullYear() : now.getFullYear() + 1
const employerSGRate = getSGRate(currentFYYear)

const DEFAULTS = {
  currentAge: 30,
  retirementAge: 65,
  currentBalance: 50000,
  annualSalary: 100000,
  salarySacrifice: 0,
  nonConcessionalContributions: 0,
  investmentReturnRate: 7,
  inflationRate: 3,
  annualFeeRate: 0.8,
}

// All state stored as strings so inputs can be cleared without jumping to 0
const DEFAULT_STRINGS = Object.fromEntries(
  Object.entries(DEFAULTS).map(([k, v]) => [k, String(v)])
)

const isValidNumber = (str) => str.trim() !== '' && !isNaN(parseFloat(str))

function validateParsed({ currentAge, retirementAge, currentBalance, annualSalary,
                          salarySacrifice, nonConcessionalContributions,
                          investmentReturnRate, inflationRate, annualFeeRate }) {
  const errors = {}

  if (isNaN(currentAge) || currentAge < 18 || currentAge > 75)
    errors.currentAge = 'Age must be between 18 and 75.'

  if (isNaN(retirementAge) || retirementAge > 75)
    errors.retirementAge = 'Retirement age must be between current age + 1 and 75.'
  else if (!isNaN(currentAge) && retirementAge <= currentAge)
    errors.retirementAge = 'Retirement age must be greater than current age.'

  if (isNaN(currentBalance) || currentBalance < 0)
    errors.currentBalance = 'Balance must be 0 or greater.'

  if (isNaN(annualSalary) || annualSalary <= 0)
    errors.annualSalary = 'Annual salary must be greater than 0.'

  if (isNaN(salarySacrifice) || salarySacrifice < 0)
    errors.salarySacrifice = 'Must be 0 or greater.'

  if (isNaN(nonConcessionalContributions) || nonConcessionalContributions < 0)
    errors.nonConcessionalContributions = 'Must be 0 or greater.'

  if (isNaN(investmentReturnRate) || investmentReturnRate < 0 || investmentReturnRate > 30)
    errors.investmentReturnRate = 'Must be between 0% and 30%.'

  if (isNaN(inflationRate) || inflationRate < 0 || inflationRate > 20)
    errors.inflationRate = 'Must be between 0% and 20%.'

  if (isNaN(annualFeeRate) || annualFeeRate < 0 || annualFeeRate > 5)
    errors.annualFeeRate = 'Must be between 0% and 5%.'

  return errors
}

// The 4 fields that can differ per scenario in comparison mode
const ALT_FIELDS = ['salarySacrifice', 'nonConcessionalContributions', 'investmentReturnRate', 'annualFeeRate']

export default function App() {
  const [inputs, setInputs] = useState(DEFAULT_STRINGS)
  const [comparisonMode, setComparisonMode] = useState(false)
  const [altInputs, setAltInputs] = useState(
    Object.fromEntries(ALT_FIELDS.map(f => [f, DEFAULT_STRINGS[f]]))
  )

  const update = (field) => (value) => setInputs(prev => ({ ...prev, [field]: value }))
  const updateAlt = (field) => (value) => setAltInputs(prev => ({ ...prev, [field]: value }))

  const handleBlur = (field) => () => {
    if (!isValidNumber(inputs[field])) {
      setInputs(prev => ({ ...prev, [field]: DEFAULT_STRINGS[field] }))
    }
  }

  const handleAltBlur = (field) => () => {
    if (!isValidNumber(altInputs[field])) {
      setAltInputs(prev => ({ ...prev, [field]: DEFAULT_STRINGS[field] }))
    }
  }

  // When toggling, always sync alt inputs to the current baseline
  const toggleComparison = () => {
    setAltInputs(Object.fromEntries(ALT_FIELDS.map(f => [f, inputs[f]])))
    setComparisonMode(prev => !prev)
  }

  const computed = useMemo(() => {
    const parsed = {
      currentAge: parseInt(inputs.currentAge, 10),
      retirementAge: parseInt(inputs.retirementAge, 10),
      currentBalance: parseFloat(inputs.currentBalance),
      annualSalary: parseFloat(inputs.annualSalary),
      salarySacrifice: parseFloat(inputs.salarySacrifice),
      nonConcessionalContributions: parseFloat(inputs.nonConcessionalContributions),
      investmentReturnRate: parseFloat(inputs.investmentReturnRate),
      inflationRate: parseFloat(inputs.inflationRate),
      annualFeeRate: parseFloat(inputs.annualFeeRate),
    }

    const errors = validateParsed(parsed)

    if (Object.keys(errors).length > 0) {
      return { errors, baseline: null, baselineWarnings: [], altErrors: {}, altProjection: null, altWarnings: [] }
    }

    const { currentAge, retirementAge, currentBalance, annualSalary, salarySacrifice,
            nonConcessionalContributions, investmentReturnRate, inflationRate, annualFeeRate } = parsed

    const baselineWarnings = getWarnings({ currentAge, retirementAge, currentBalance, annualSalary, employerSGRate, salarySacrifice })
    const baseline = projectBalance({
      currentAge, retirementAge, currentBalance, annualSalary, employerSGRate, salarySacrifice,
      nonConcessionalContributions,
      investmentReturnRate: investmentReturnRate / 100,
      inflationRate: inflationRate / 100,
      annualFeeRate: annualFeeRate / 100,
    })

    let altErrors = {}
    let altProjection = null
    let altWarnings = []

    if (comparisonMode) {
      const altSalarySacrifice = parseFloat(altInputs.salarySacrifice)
      const altNCC = parseFloat(altInputs.nonConcessionalContributions)
      const altReturnRate = parseFloat(altInputs.investmentReturnRate)
      const altFeeRate = parseFloat(altInputs.annualFeeRate)

      if (isNaN(altSalarySacrifice) || altSalarySacrifice < 0)
        altErrors.salarySacrifice = 'Must be 0 or greater.'
      if (isNaN(altNCC) || altNCC < 0)
        altErrors.nonConcessionalContributions = 'Must be 0 or greater.'
      if (isNaN(altReturnRate) || altReturnRate < 0 || altReturnRate > 30)
        altErrors.investmentReturnRate = 'Must be between 0% and 30%.'
      if (isNaN(altFeeRate) || altFeeRate < 0 || altFeeRate > 5)
        altErrors.annualFeeRate = 'Must be between 0% and 5%.'

      if (Object.keys(altErrors).length === 0) {
        altWarnings = getWarnings({ currentAge, retirementAge, currentBalance, annualSalary, employerSGRate, salarySacrifice: altSalarySacrifice })
        altProjection = projectBalance({
          currentAge, retirementAge, currentBalance, annualSalary, employerSGRate,
          salarySacrifice: altSalarySacrifice,
          nonConcessionalContributions: altNCC,
          investmentReturnRate: altReturnRate / 100,
          inflationRate: inflationRate / 100,
          annualFeeRate: altFeeRate / 100,
        })
      }
    }

    return { errors: {}, baseline, baselineWarnings, altErrors, altProjection, altWarnings }
  }, [inputs, altInputs, comparisonMode])

  const { errors, baseline, baselineWarnings, altErrors, altProjection, altWarnings } = computed
  const hasErrors = Object.keys(errors).length > 0
  const allWarnings = [...new Set([...baselineWarnings, ...altWarnings])]

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100">
      <header className="border-b border-slate-700/50 px-6 py-5">
        <h1 className="text-xl font-semibold tracking-tight">Australian Superannuation Calculator</h1>
        <p className="mt-0.5 text-sm text-slate-400">FY2025–26 · all figures in AUD</p>
      </header>

      <main className="mx-auto max-w-7xl grid grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-2">
        {/* Left column — inputs */}
        <div className="flex flex-col gap-4">
          <PersonalDetailsInputs
            currentAge={inputs.currentAge}
            retirementAge={inputs.retirementAge}
            currentBalance={inputs.currentBalance}
            onCurrentAgeChange={update('currentAge')}
            onRetirementAgeChange={update('retirementAge')}
            onCurrentBalanceChange={update('currentBalance')}
            onCurrentAgeBlur={handleBlur('currentAge')}
            onRetirementAgeBlur={handleBlur('retirementAge')}
            onCurrentBalanceBlur={handleBlur('currentBalance')}
            errors={errors}
          />
          <IncomeInputs
            annualSalary={inputs.annualSalary}
            onAnnualSalaryChange={update('annualSalary')}
            onAnnualSalaryBlur={handleBlur('annualSalary')}
            errors={errors}
          />
          <ContributionsInputs
            employerSGRate={employerSGRate}
            salarySacrifice={inputs.salarySacrifice}
            nonConcessionalContributions={inputs.nonConcessionalContributions}
            onSalarySacrificeChange={update('salarySacrifice')}
            onNonConcessionalContributionsChange={update('nonConcessionalContributions')}
            onSalarySacrificeBlur={handleBlur('salarySacrifice')}
            onNonConcessionalContributionsBlur={handleBlur('nonConcessionalContributions')}
            errors={errors}
          />
          <AssumptionsInputs
            investmentReturnRate={inputs.investmentReturnRate}
            inflationRate={inputs.inflationRate}
            annualFeeRate={inputs.annualFeeRate}
            onInvestmentReturnRateChange={update('investmentReturnRate')}
            onInflationRateChange={update('inflationRate')}
            onAnnualFeeRateChange={update('annualFeeRate')}
            onInvestmentReturnRateBlur={handleBlur('investmentReturnRate')}
            onInflationRateBlur={handleBlur('inflationRate')}
            onAnnualFeeRateBlur={handleBlur('annualFeeRate')}
            errors={errors}
          />
        </div>

        {/* Right column — results */}
        <div className="flex flex-col gap-4">
          <CompareToggle isOn={comparisonMode} onToggle={toggleComparison} />

          {hasErrors ? (
            <div className="rounded-xl bg-[#1e293b] p-6 text-sm text-slate-400">
              Please fix the errors above to see your projection.
            </div>
          ) : comparisonMode ? (
            <>
              {/* Side-by-side scenario cards */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex-1 rounded-xl bg-[#1e293b] p-5">
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Baseline</h3>
                  <p className="mb-4 text-xs text-slate-500">Reflects your current inputs</p>
                  <ScenarioCard projection={baseline} />
                </div>
                <div className="flex-1 rounded-xl bg-[#1e293b] p-5">
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">Alternative</h3>
                  <AlternativeInputs
                    inputs={altInputs}
                    errors={altErrors}
                    onInputChange={updateAlt}
                    onBlur={handleAltBlur}
                  />
                  {altProjection ? (
                    <ScenarioCard projection={altProjection} />
                  ) : (
                    <p className="text-xs text-slate-500">Fix the errors above to see this projection.</p>
                  )}
                </div>
              </div>

              {altProjection && (
                <ComparisonSummary
                  baselineBalance={baseline.projectedBalance}
                  altBalance={altProjection.projectedBalance}
                />
              )}

              {allWarnings.length > 0 && <WarningsPanel warnings={allWarnings} />}

              <ProjectionChart
                yearlyData={baseline.yearlyData}
                altYearlyData={altProjection?.yearlyData ?? null}
                comparisonMode={true}
              />

              <YearByYearTable
                yearlyData={baseline.yearlyData}
                altYearlyData={altProjection?.yearlyData ?? null}
                comparisonMode={true}
              />
            </>
          ) : (
            <>
              <KeyNumbers
                projectedBalance={baseline.projectedBalance}
                realBalance={baseline.realBalance}
                yearsToRetirement={parseInt(inputs.retirementAge, 10) - parseInt(inputs.currentAge, 10)}
              />
              {baselineWarnings.length > 0 && <WarningsPanel warnings={baselineWarnings} />}
              <ProjectionChart yearlyData={baseline.yearlyData} />
              <YearByYearTable yearlyData={baseline.yearlyData} />
            </>
          )}
        </div>
      </main>

      <footer className="border-t border-slate-700/50 mt-4">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-xs text-slate-500">
            This calculator is for educational purposes only and does not constitute financial advice.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400">
              Built by{' '}
              <span className="font-medium text-slate-300">Saksham Nagpal</span>
              {' '}using{' '}
              <span className="font-medium text-slate-300">Claude</span>
            </span>
            <span className="text-slate-700">|</span>
            <a
              href="https://www.linkedin.com/in/sakshamnagpal/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/sakshamnagpal"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
