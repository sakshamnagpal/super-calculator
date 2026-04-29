// ATO SG rate schedule: ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/super-contributions/super-guarantee
export function getSGRate(year) {
  return year >= 2026 ? 0.12 : 0.115; // 11.5% FY2024-25, 12% from FY2025-26
}

// ATO concessional contributions cap $30,000: ato.gov.au/individuals/super/growing-and-keeping-track-of-your-super/caps-on-super-contributions
export function getConcessionalCap() {
  return 30_000;
}

// ATO non-concessional contributions cap $110,000: ato.gov.au/individuals/super/growing-and-keeping-track-of-your-super/caps-on-super-contributions
export function getNonConcessionalCap() {
  return 110_000;
}

// ATO standard contributions tax 15%: ato.gov.au/individuals/super/growing-and-keeping-track-of-your-super/how-super-is-taxed
// ATO Division 293 — additional 15% for income > $250,000: ato.gov.au/individuals/super/growing-and-keeping-track-of-your-super/how-super-is-taxed/division-293-tax
export function calculateContributionsTax(concessionalAmount, annualIncome) {
  const standardTaxRate = 0.15;
  const division293Rate = isDivision293Applicable(annualIncome) ? 0.15 : 0;
  return concessionalAmount * (standardTaxRate + division293Rate);
}

// ATO LISTO — 15% of concessional contributions, capped at $500, for earners under $37,000:
// ato.gov.au/individuals/super/growing-and-keeping-track-of-your-super/how-super-is-taxed/low-income-super-tax-offset
export function calculateLISTO(concessionalAmount, annualIncome) {
  const listoIncomeThreshold = 37_000;
  if (annualIncome >= listoIncomeThreshold) return 0;
  return Math.min(concessionalAmount * 0.15, 500);
}

export function isConcessionalCapBreached(employerContributions, salarySacrifice, otherConcessional) {
  return (employerContributions + salarySacrifice + otherConcessional) > getConcessionalCap();
}

// ATO Division 293 income threshold: $250,000
export function isDivision293Applicable(annualIncome) {
  return annualIncome > 250_000;
}

// Returns an array of warning strings for informational display. Does not affect calculation.
export function getWarnings({ currentAge, retirementAge, currentBalance, annualSalary, employerSGRate, salarySacrifice }) {
  const warnings = [];

  const totalConcessional = annualSalary * employerSGRate + salarySacrifice;

  // ATO: excess concessional contributions taxed at marginal rate
  if (totalConcessional > getConcessionalCap()) {
    warnings.push(
      `Your total concessional contributions ($${Math.round(totalConcessional).toLocaleString('en-AU')}) exceed the $30,000 annual cap. Amounts over the cap are taxed at your marginal rate. Consider reducing your salary sacrifice.`
    );
  }

  // ATO Division 293: additional 15% tax above $250,000 income
  if (isDivision293Applicable(annualSalary)) {
    warnings.push(
      'Your income exceeds $250,000. An additional Division 293 tax of 15% applies to your concessional contributions on top of the standard 15% contributions tax.'
    );
  }

  // ATO preservation age: 60 for those born after 1 July 1964
  if (retirementAge < 60) {
    warnings.push(
      'Your intended retirement age is below the preservation age of 60. You may not be able to access your super as a lump sum before this age.'
    );
  }

  if (currentBalance < 10_000 && currentAge > 35) {
    warnings.push(
      'Your current super balance appears low for your age. Consider reviewing your contribution history with your fund.'
    );
  }

  return warnings;
}

export function projectBalance(inputs) {
  const {
    currentAge,
    retirementAge,
    currentBalance,
    annualSalary,
    employerSGRate,
    salarySacrifice,
    nonConcessionalContributions,
    investmentReturnRate,
    inflationRate,
    annualFeeRate,
  } = inputs;

  const yearsToRetirement = retirementAge - currentAge;
  const yearlyData = [];
  let nominalBalance = currentBalance;
  let cumulativeInflationFactor = 1;

  for (let yearIndex = 0; yearIndex < yearsToRetirement; yearIndex++) {
    const age = currentAge + yearIndex;
    const fyYear = new Date().getFullYear() + yearIndex + 1;

    const employerContribution = annualSalary * employerSGRate;
    const cappedConcessionalContributions = Math.min(
      employerContribution + salarySacrifice,
      getConcessionalCap()
    );
    const cappedNonConcessionalContributions = Math.min(
      nonConcessionalContributions,
      getNonConcessionalCap()
    );

    const contributionsTax = calculateContributionsTax(cappedConcessionalContributions, annualSalary);
    const listo = calculateLISTO(cappedConcessionalContributions, annualSalary);
    const netConcessionalContributions = cappedConcessionalContributions - contributionsTax + listo;
    const totalNetContributions = netConcessionalContributions + cappedNonConcessionalContributions;

    // Mid-year approximation: contributions assumed to flow in evenly through the year
    const balanceMidYear = nominalBalance + totalNetContributions / 2;
    const investmentReturn = balanceMidYear * investmentReturnRate;
    const feesCharged = balanceMidYear * annualFeeRate;

    nominalBalance = nominalBalance + totalNetContributions + investmentReturn - feesCharged;
    cumulativeInflationFactor *= 1 + inflationRate;

    yearlyData.push({
      year: fyYear,
      age,
      balance: Math.round(nominalBalance / cumulativeInflationFactor),
      nominalBalance: Math.round(nominalBalance),
      employerContribution: Math.round(employerContribution),
      concessionalContributions: Math.round(cappedConcessionalContributions),
      nonConcessionalContributions: Math.round(cappedNonConcessionalContributions),
      contributionsTax: Math.round(contributionsTax),
      investmentReturn: Math.round(investmentReturn),
    });
  }

  const projectedBalance = Math.round(nominalBalance);
  const realBalance = Math.round(nominalBalance / cumulativeInflationFactor);

  return { projectedBalance, realBalance, yearlyData };
}
