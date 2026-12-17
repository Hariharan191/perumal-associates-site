export type CalculatorKind = 'emi' | 'eligibility' | 'prepayment' | 'rate' | 'transfer' | 'stamp'

export interface EmiPreset {
  amount: { min: number; max: number; step: number; value: number }
  rate: { min: number; max: number; step: number; value: number }
  years: { min: number; max: number; step: number; value: number }
}

export interface CalculatorDef {
  slug: string
  name: string
  short: string
  description: string
  kind: CalculatorKind
  /** Loan type used for enquiry and WhatsApp prefill */
  loanType: string
  preset?: EmiPreset
}

/** Sample default values only. They are not quotes or offers. */
const emi = (amount: [number, number, number, number], rate: [number, number], years: [number, number]): EmiPreset => ({
  amount: { min: amount[0], max: amount[1], step: amount[2], value: amount[3] },
  rate: { min: 1, max: rate[0], step: 0.05, value: rate[1] },
  years: { min: 1, max: years[0], step: 1, value: years[1] },
})

export const calculators: CalculatorDef[] = [
  { slug: 'home-loan-emi-calculator', name: 'Home Loan EMI Calculator', short: 'Home loan EMI', kind: 'emi', loanType: 'Home Loan',
    description: 'Estimate your monthly EMI, total interest and repayment for a home loan.',
    preset: emi([100000, 50000000, 50000, 3000000], [20, 8.5], [30, 20]) },
  { slug: 'mortgage-loan-emi-calculator', name: 'Mortgage Loan EMI Calculator', short: 'Mortgage loan EMI', kind: 'emi', loanType: 'Mortgage Loan',
    description: 'Work out EMIs for a loan secured against property you own.',
    preset: emi([100000, 50000000, 50000, 2500000], [24, 10], [20, 15]) },
  { slug: 'loan-against-property-emi-calculator', name: 'Loan Against Property EMI Calculator', short: 'LAP EMI', kind: 'emi', loanType: 'Loan Against Property',
    description: 'See the EMI and interest cost of a loan against residential or commercial property.',
    preset: emi([100000, 50000000, 50000, 2000000], [24, 10.5], [20, 15]) },
  { slug: 'personal-loan-emi-calculator', name: 'Personal Loan EMI Calculator', short: 'Personal loan EMI', kind: 'emi', loanType: 'Personal Loan',
    description: 'Plan a personal loan with a clear view of your monthly EMI.',
    preset: emi([10000, 4000000, 10000, 500000], [36, 12], [7, 4]) },
  { slug: 'business-loan-emi-calculator', name: 'Business Loan EMI Calculator', short: 'Business loan EMI', kind: 'emi', loanType: 'Business Loan',
    description: 'Estimate EMIs for working capital or expansion funding.',
    preset: emi([50000, 50000000, 50000, 1000000], [36, 14], [15, 5]) },
  { slug: 'loan-eligibility-calculator', name: 'Loan Eligibility Calculator', short: 'Loan eligibility', kind: 'eligibility', loanType: 'Home Loan',
    description: 'Find out roughly how much you may be able to borrow based on income and existing EMIs.' },
  { slug: 'loan-prepayment-calculator', name: 'Loan Prepayment Calculator', short: 'Prepayment savings', kind: 'prepayment', loanType: 'Home Loan',
    description: 'See how much interest and time a part-prepayment can save.' },
  { slug: 'interest-rate-calculator', name: 'Interest Rate Calculator', short: 'Find your interest rate', kind: 'rate', loanType: 'Home Loan',
    description: 'Work out the effective interest rate from your loan amount, EMI and tenure.' },
  { slug: 'balance-transfer-savings-calculator', name: 'Balance Transfer Savings Calculator', short: 'Balance transfer savings', kind: 'transfer', loanType: 'Balance Transfer',
    description: 'Compare your current loan with a lower-rate offer, after transfer costs.' },
  { slug: 'stamp-duty-registration-calculator', name: 'Stamp Duty and Registration Cost Estimator', short: 'Stamp duty & registration', kind: 'stamp', loanType: 'Property Purchase Loan',
    description: 'Estimate stamp duty and registration charges for a property purchase by state.' },
]

export const getCalculator = (slug: string) => calculators.find((c) => c.slug === slug)

export const CALCULATOR_DISCLAIMER =
  'Results are indicative estimates for planning only and are not official loan quotations or offers. Actual EMI, eligibility, interest rate and charges are decided by the lending institution.'
