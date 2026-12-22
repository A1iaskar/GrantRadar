export interface MoneyInput {
  /** Tuition for the first year, tenge. */
  tuition: number
  years: number
  /** Yearly tuition growth, e.g. 0.05. */
  growth: number
  /** What the family can pay per year, tenge. */
  budget: number
  /** Yearly loan interest, e.g. 0.12. */
  rate: number
  /** Years to pay the loan back after graduation. */
  loanYears: number
  /** Monthly stipend that comes with the grant. */
  stipend: number
  stipendMonths: number
}

export interface MoneyYear { year: number; tuition: number; family: number; borrowed: number }

export interface MoneyResult {
  years: MoneyYear[]
  tuitionTotal: number
  stipendTotal: number
  /** How much better off you are with a grant: no tuition plus the stipend. */
  grantValue: number
  borrowed: number
  /** Loan balance on graduation day, with interest accrued while studying. */
  debtAtGraduation: number
  monthlyPayment: number
  interest: number
}

export function compareMoney(input: MoneyInput): MoneyResult {
  const years: MoneyYear[] = []
  let debt = 0
  for (let i = 0; i < input.years; i++) {
    const tuition = Math.round(input.tuition * (1 + input.growth) ** i)
    const family = Math.min(tuition, input.budget)
    const borrowed = tuition - family
    // Borrowed at the start of the year, interest is added at its end.
    debt = (debt + borrowed) * (1 + input.rate)
    years.push({ year: i + 1, tuition, family, borrowed })
  }

  const months = input.loanYears * 12
  const monthlyRate = input.rate / 12
  const monthlyPayment =
    debt === 0 ? 0
    : monthlyRate === 0 ? debt / months
    : (debt * monthlyRate) / (1 - (1 + monthlyRate) ** -months)

  const tuitionTotal = years.reduce((sum, y) => sum + y.tuition, 0)
  const borrowed = years.reduce((sum, y) => sum + y.borrowed, 0)
  const stipendTotal = input.stipend * input.stipendMonths * input.years
  return {
    years, tuitionTotal, stipendTotal, borrowed, monthlyPayment,
    grantValue: tuitionTotal + stipendTotal,
    debtAtGraduation: debt,
    interest: monthlyPayment * months - borrowed,
  }
}
