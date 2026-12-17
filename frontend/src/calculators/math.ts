/**
 * Pure loan maths used by every calculator. No React here, so it is easy to test
 * and to reuse on the server later.
 *
 * EMI = P × R × (1+R)^N / ((1+R)^N − 1)
 *   P = principal, R = monthly rate (annual % / 12 / 100), N = number of monthly instalments
 */

export interface YearRow {
  year: number
  principal: number
  interest: number
  balance: number
}

export interface EmiResult {
  emi: number
  totalInterest: number
  totalPayment: number
  principal: number
  months: number
  yearly: YearRow[]
}

const safe = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0)

export function monthlyRate(annualPct: number): number {
  return safe(annualPct) / 12 / 100
}

export function calcEmi(principal: number, annualPct: number, months: number): number {
  const P = safe(principal)
  const N = Math.round(safe(months))
  if (!P || !N) return 0
  const R = monthlyRate(annualPct)
  if (R === 0) return P / N // zero-interest case
  const f = Math.pow(1 + R, N)
  return (P * R * f) / (f - 1)
}

/** Builds a full amortisation, grouped by loan year. */
export function amortise(principal: number, annualPct: number, months: number, emiOverride?: number): EmiResult {
  const P = safe(principal)
  const N = Math.round(safe(months))
  const R = monthlyRate(annualPct)
  const emi = emiOverride ?? calcEmi(P, annualPct, N)
  const yearly: YearRow[] = []
  if (!P || !N || !emi) {
    return { emi: 0, totalInterest: 0, totalPayment: 0, principal: P, months: N, yearly }
  }
  let balance = P
  let totalInterest = 0
  let m = 0
  let row: YearRow = { year: 1, principal: 0, interest: 0, balance }
  while (balance > 0.005 && m < 1200) {
    const interest = balance * R
    let principalPart = emi - interest
    if (principalPart <= 0) break // EMI cannot cover interest; avoid infinite loop
    if (principalPart > balance) principalPart = balance
    balance -= principalPart
    totalInterest += interest
    row.principal += principalPart
    row.interest += interest
    row.balance = Math.max(balance, 0)
    m++
    if (m % 12 === 0 || balance <= 0.005) {
      yearly.push(row)
      row = { year: row.year + 1, principal: 0, interest: 0, balance }
    }
  }
  return { emi, totalInterest, totalPayment: P + totalInterest, principal: P, months: m, yearly }
}

/** Present value of an EMI stream: the loan amount that a given EMI can service. */
export function principalForEmi(emi: number, annualPct: number, months: number): number {
  const E = safe(emi)
  const N = Math.round(safe(months))
  if (!E || !N) return 0
  const R = monthlyRate(annualPct)
  if (R === 0) return E * N
  const f = Math.pow(1 + R, N)
  return (E * (f - 1)) / (R * f)
}

/** Months needed to repay `principal` with a fixed EMI. Infinity if EMI never covers interest. */
export function monthsForEmi(principal: number, annualPct: number, emi: number): number {
  const P = safe(principal)
  const E = safe(emi)
  if (!P) return 0
  if (!E) return Infinity
  const R = monthlyRate(annualPct)
  if (R === 0) return Math.ceil(P / E)
  if (E <= P * R) return Infinity
  // subtract a tiny epsilon so floating-point noise does not add an extra month
  return Math.ceil(-Math.log(1 - (P * R) / E) / Math.log(1 + R) - 1e-9)
}

/** Outstanding balance after `paid` EMIs. */
export function outstandingAfter(principal: number, annualPct: number, months: number, paid: number): number {
  const P = safe(principal)
  const N = Math.round(safe(months))
  const k = Math.min(Math.round(safe(paid)), N)
  const R = monthlyRate(annualPct)
  if (!P || !N) return 0
  if (R === 0) return P - (P / N) * k
  const emi = calcEmi(P, annualPct, N)
  const f = Math.pow(1 + R, k)
  return Math.max(P * f - (emi * (f - 1)) / R, 0)
}

/** Solves the annual interest rate (%) given principal, EMI and tenure. Returns NaN when impossible. */
export function solveRate(principal: number, emi: number, months: number): number {
  const P = safe(principal)
  const E = safe(emi)
  const N = Math.round(safe(months))
  if (!P || !E || !N) return NaN
  if (E * N < P - 0.01) return NaN // EMIs don't even repay principal
  if (Math.abs(E * N - P) < 0.01) return 0
  let lo = 0
  let hi = 100 // % p.a.
  if (calcEmi(P, hi, N) < E) return NaN
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (calcEmi(P, mid, N) > E) hi = mid
    else lo = mid
  }
  return (lo + hi) / 2
}

export interface PrepaymentResult {
  original: EmiResult
  outstandingAtPrepayment: number
  newBalance: number
  mode: 'tenure' | 'emi'
  newEmi: number
  newRemainingMonths: number
  newTotalInterest: number
  interestSaved: number
  monthsSaved: number
}

/**
 * One-time prepayment after `afterMonths` EMIs.
 * mode "tenure": keep EMI, shorten tenure. mode "emi": keep tenure, lower EMI.
 */
export function prepayment(
  principal: number,
  annualPct: number,
  months: number,
  afterMonths: number,
  amount: number,
  mode: 'tenure' | 'emi',
): PrepaymentResult {
  const original = amortise(principal, annualPct, months)
  const N = Math.round(safe(months))
  const k = Math.min(Math.round(safe(afterMonths)), N)
  const outstanding = outstandingAfter(principal, annualPct, N, k)
  const pre = Math.min(safe(amount), outstanding)
  const newBalance = outstanding - pre
  const remaining = N - k
  const interestPaidSoFar = original.emi * k - (safe(principal) - outstanding)

  let newEmi = original.emi
  let newRemainingMonths = remaining
  let restInterest = 0
  if (newBalance > 0.5 && remaining > 0) {
    if (mode === 'tenure') {
      newRemainingMonths = monthsForEmi(newBalance, annualPct, original.emi)
      restInterest = amortise(newBalance, annualPct, newRemainingMonths, original.emi).totalInterest
    } else {
      newEmi = calcEmi(newBalance, annualPct, remaining)
      restInterest = amortise(newBalance, annualPct, remaining).totalInterest
    }
  } else {
    newRemainingMonths = 0
    newEmi = 0
  }
  const newTotalInterest = Math.max(interestPaidSoFar, 0) + restInterest
  return {
    original,
    outstandingAtPrepayment: outstanding,
    newBalance,
    mode,
    newEmi,
    newRemainingMonths,
    newTotalInterest,
    interestSaved: Math.max(original.totalInterest - newTotalInterest, 0),
    monthsSaved: Math.max(remaining - newRemainingMonths, 0),
  }
}

export interface EligibilityResult {
  maxEmi: number
  eligibleLoan: number
  foirUsed: number
  emiResult: EmiResult
}

/**
 * Indicative eligibility using a FOIR (fixed obligations to income ratio) approach:
 * the share of net monthly income lenders typically allow toward all EMIs.
 */
export function eligibility(
  netMonthlyIncome: number,
  existingEmis: number,
  annualPct: number,
  months: number,
  foirPct: number,
): EligibilityResult {
  const maxEmi = Math.max(safe(netMonthlyIncome) * (safe(foirPct) / 100) - safe(existingEmis), 0)
  const eligibleLoan = principalForEmi(maxEmi, annualPct, months)
  return { maxEmi, eligibleLoan, foirUsed: foirPct, emiResult: amortise(eligibleLoan, annualPct, months) }
}

export interface BalanceTransferResult {
  currentEmi: number
  newEmi: number
  currentInterest: number
  newInterest: number
  transferCosts: number
  netSavings: number
  monthlySavings: number
  current: EmiResult
  proposed: EmiResult
}

export function balanceTransfer(
  outstanding: number,
  currentPct: number,
  newPct: number,
  remainingMonths: number,
  feePct: number,
  otherCharges: number,
): BalanceTransferResult {
  const current = amortise(outstanding, currentPct, remainingMonths)
  const proposed = amortise(outstanding, newPct, remainingMonths)
  const transferCosts = (safe(outstanding) * safe(feePct)) / 100 + safe(otherCharges)
  return {
    currentEmi: current.emi,
    newEmi: proposed.emi,
    currentInterest: current.totalInterest,
    newInterest: proposed.totalInterest,
    transferCosts,
    netSavings: current.totalInterest - proposed.totalInterest - transferCosts,
    monthlySavings: current.emi - proposed.emi,
    current,
    proposed,
  }
}
