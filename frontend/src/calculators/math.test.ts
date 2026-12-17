import { describe, expect, it } from 'vitest'
import { amortise, balanceTransfer, calcEmi, eligibility, monthsForEmi, outstandingAfter, prepayment, principalForEmi, solveRate } from './math'
import { estimateStampDuty } from './stampDuty'
import { normaliseMobile, validateEnquiry } from '../components/EnquiryForm'

describe('EMI', () => {
  it('matches the standard formula', () => {
    // 30,00,000 at 8.5% for 20 years -> ₹26,035 (rounded)
    expect(Math.round(calcEmi(3000000, 8.5, 240))).toBe(26035)
    // 1,00,000 at 12% for 12 months -> ₹8,885
    expect(Math.round(calcEmi(100000, 12, 12))).toBe(8885)
  })
  it('handles zero interest', () => {
    expect(calcEmi(120000, 0, 12)).toBe(10000)
    const r = amortise(120000, 0, 12)
    expect(r.totalInterest).toBe(0)
    expect(r.totalPayment).toBe(120000)
  })
  it('returns zero for invalid input', () => {
    expect(calcEmi(NaN, 8, 12)).toBe(0)
    expect(calcEmi(-5, 8, 12)).toBe(0)
    expect(calcEmi(100000, 8, 0)).toBe(0)
    expect(amortise(0, 8, 12).yearly).toHaveLength(0)
  })
  it('amortisation sums to principal and splits into years', () => {
    const r = amortise(3000000, 8.5, 240)
    expect(r.yearly).toHaveLength(20)
    const principal = r.yearly.reduce((s, y) => s + y.principal, 0)
    expect(principal).toBeCloseTo(3000000, 0)
    expect(r.totalPayment).toBeCloseTo(r.emi * 240, 0)
    expect(r.yearly.at(-1)!.balance).toBeCloseTo(0, 2)
  })
})

describe('inverse functions', () => {
  it('principalForEmi inverts calcEmi', () => {
    const emi = calcEmi(2500000, 9, 180)
    expect(principalForEmi(emi, 9, 180)).toBeCloseTo(2500000, 2)
  })
  it('solveRate recovers the rate', () => {
    const emi = calcEmi(2500000, 9.25, 240)
    expect(solveRate(2500000, emi, 240)).toBeCloseTo(9.25, 4)
    expect(solveRate(120000, 10000, 12)).toBeCloseTo(0, 6)
    expect(solveRate(100000, 100, 12)).toBeNaN()
  })
  it('monthsForEmi and outstandingAfter are consistent', () => {
    const emi = calcEmi(1000000, 10, 120)
    expect(monthsForEmi(1000000, 10, emi)).toBe(120)
    expect(monthsForEmi(1000000, 10, 1000)).toBe(Infinity)
    expect(outstandingAfter(1000000, 10, 120, 120)).toBeCloseTo(0, 2)
  })
})

describe('prepayment', () => {
  it('saves interest and shortens tenure', () => {
    const r = prepayment(3000000, 8.5, 240, 36, 300000, 'tenure')
    expect(r.interestSaved).toBeGreaterThan(0)
    expect(r.monthsSaved).toBeGreaterThan(0)
    expect(r.newEmi).toBeCloseTo(r.original.emi, 6)
  })
  it('reduce-EMI mode lowers EMI with same tenure', () => {
    const r = prepayment(3000000, 8.5, 240, 36, 300000, 'emi')
    expect(r.newEmi).toBeLessThan(r.original.emi)
    expect(r.newRemainingMonths).toBe(204)
  })
  it('zero prepayment saves nothing', () => {
    expect(prepayment(3000000, 8.5, 240, 36, 0, 'tenure').interestSaved).toBeCloseTo(0, 0)
  })
})

describe('eligibility & balance transfer', () => {
  it('eligibility uses FOIR minus existing EMIs', () => {
    const r = eligibility(100000, 10000, 8.5, 240, 50)
    expect(r.maxEmi).toBe(40000)
    expect(calcEmi(r.eligibleLoan, 8.5, 240)).toBeCloseTo(40000, 4)
    expect(eligibility(20000, 15000, 8.5, 240, 50).eligibleLoan).toBe(0)
  })
  it('balance transfer nets out costs', () => {
    const r = balanceTransfer(2500000, 9.5, 8.5, 180, 0.5, 10000)
    expect(r.transferCosts).toBe(22500)
    expect(r.netSavings).toBeCloseTo(r.currentInterest - r.newInterest - 22500, 6)
    expect(r.newEmi).toBeLessThan(r.currentEmi)
  })
})

describe('stamp duty', () => {
  it('applies rates and caps', () => {
    const r = estimateStampDuty(5000000, 7, 2, undefined, 0)
    expect(r.stampDuty).toBe(350000)
    expect(r.registration).toBe(100000)
    expect(estimateStampDuty(5000000, 6, 1, 30000, 0).registration).toBe(30000)
  })
})

describe('enquiry validation', () => {
  it('normalises Indian mobile numbers', () => {
    expect(normaliseMobile('+91 94447 36254')).toBe('9444736254')
    expect(normaliseMobile('09444736254')).toBe('9444736254')
    expect(normaliseMobile('12345')).toBeNull()
    expect(normaliseMobile('5444736254')).toBeNull()
  })
  it('flags required fields', () => {
    const e = validateEnquiry({ fullName: '', mobileNumber: '', email: 'x', city: '', loanType: '', loanAmount: '', employmentType: '', preferredContactMethod: '', message: '', website: '' })
    expect(Object.keys(e).sort()).toEqual(['city', 'email', 'employmentType', 'fullName', 'loanAmount', 'loanType', 'mobileNumber', 'preferredContactMethod'].sort())
  })
})
