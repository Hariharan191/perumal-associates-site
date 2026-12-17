import { useMemo, useState } from 'react'
import { DonutChart } from '../components/charts/DonutChart'
import { StackedBarChart } from '../components/charts/StackedBarChart'
import { formatINR, formatMonths } from '../services/format'
import { amortise, balanceTransfer, eligibility, prepayment, solveRate, type EmiResult } from './math'
import type { CalculatorDef, EmiPreset } from './registry'
import { STATE_RATES, estimateStampDuty } from './stampDuty'
import { COLORS, CalculatorShell, ChartCard, SelectField, SliderField, Stat, Toggle, isValid } from './ui'

/** Pie + yearly bar charts shared by the EMI-style calculators. */
function EmiCharts({ result, title = 'Yearly repayment breakdown' }: { result: EmiResult; title?: string }) {
  if (!result.emi) return null
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <ChartCard title="Principal vs interest">
          <DonutChart
            data={[
              { label: 'Principal amount', value: result.principal, color: COLORS.principal },
              { label: 'Interest amount', value: result.totalInterest, color: COLORS.interest },
            ]}
            centerLabel="Total repayment"
            centerValue={formatINR(result.totalPayment)}
            size={200}
          />
        </ChartCard>
      </div>
      <div className="lg:col-span-3">
        <ChartCard title={title}>
          <StackedBarChart
            title={title}
            series={[
              { label: 'Principal paid', color: COLORS.principal },
              { label: 'Interest paid', color: COLORS.interest },
            ]}
            data={result.yearly.map((y) => ({ label: `Y${y.year}`, values: [y.principal, y.interest] }))}
          />
        </ChartCard>
      </div>
    </div>
  )
}

function AmortisationTable({ result }: { result: EmiResult }) {
  const [open, setOpen] = useState(false)
  if (!result.emi) return null
  return (
    <div className="card overflow-hidden">
      <button type="button" className="flex w-full items-center justify-between px-6 py-4 text-left font-semibold text-navy-900 hover:bg-navy-50/50" aria-expanded={open} onClick={() => setOpen(!open)}>
        Year-by-year amortisation schedule
        <span className="text-sm text-gold-600">{open ? 'Hide' : 'Show'}</span>
      </button>
      {open && (
        <div className="max-h-96 overflow-auto border-t border-navy-900/10">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-navy-50 text-left text-xs text-ink-soft uppercase">
              <tr><th className="px-6 py-3">Year</th><th className="px-6 py-3 text-right">Principal</th><th className="px-6 py-3 text-right">Interest</th><th className="px-6 py-3 text-right">Balance</th></tr>
            </thead>
            <tbody className="divide-y divide-navy-900/5">
              {result.yearly.map((y) => (
                <tr key={y.year}><td className="px-6 py-2.5">{y.year}</td><td className="px-6 py-2.5 text-right">{formatINR(y.principal)}</td><td className="px-6 py-2.5 text-right">{formatINR(y.interest)}</td><td className="px-6 py-2.5 text-right font-medium">{formatINR(y.balance)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ---------------- EMI ----------------

export function EmiCalculator({ def }: { def: CalculatorDef & { preset: EmiPreset } }) {
  const p = def.preset
  const [amount, setAmount] = useState(p.amount.value)
  const [rate, setRate] = useState(p.rate.value)
  const [years, setYears] = useState(p.years.value)
  const valid = isValid(amount, p.amount.min, p.amount.max) && isValid(rate, 0, p.rate.max) && isValid(years, p.years.min, p.years.max)
  const result = useMemo(() => (valid ? amortise(amount, rate, years * 12) : amortise(0, 0, 0)), [amount, rate, years, valid])

  const reset = () => {
    setAmount(p.amount.value)
    setRate(p.rate.value)
    setYears(p.years.value)
  }
  const msg = `Hello, I used the ${def.name} on your website. Loan amount: ${formatINR(amount)}, interest rate: ${rate}% p.a., tenure: ${years} years, estimated EMI: ${formatINR(result.emi)}. I would like to know more about ${def.loanType} options.`

  return (
    <>
      <CalculatorShell
        loanType={def.loanType}
        amount={amount}
        onReset={reset}
        whatsappMessage={msg}
        inputs={
          <>
            <SliderField label="Loan amount" unit="inr" value={amount} onChange={setAmount} min={p.amount.min} max={p.amount.max} step={p.amount.step} />
            <SliderField label="Interest rate (p.a.)" unit="pct" value={rate} onChange={setRate} min={0} max={p.rate.max} step={p.rate.step} hint="0% allowed" />
            <SliderField label="Loan tenure" unit="years" value={years} onChange={setYears} min={p.years.min} max={p.years.max} step={p.years.step} />
          </>
        }
        results={
          valid ? (
            <>
              <Stat label="Monthly EMI" value={formatINR(result.emi)} highlight />
              <div className="grid grid-cols-2 gap-3">
                <Stat label="Loan amount" value={formatINR(amount)} />
                <Stat label="Interest rate" value={`${rate}% p.a.`} />
                <Stat label="Loan tenure" value={`${years} yrs`} sub={`${years * 12} EMIs`} />
                <Stat label="Total interest" value={formatINR(result.totalInterest)} />
              </div>
              <Stat label="Total repayment (principal + interest)" value={formatINR(result.totalPayment)} />
            </>
          ) : (
            <InvalidNote />
          )
        }
        charts={valid && (
          <>
            <EmiCharts result={result} />
            <AmortisationTable result={result} />
          </>
        )}
      />
    </>
  )
}

function InvalidNote() {
  return <p className="rounded-xl bg-maroon-700/5 p-4 text-sm text-maroon-700">Please correct the highlighted values to see your estimate.</p>
}

// ---------------- Eligibility ----------------

const ELIG_DEFAULTS = { income: 75000, existing: 5000, rate: 8.5, years: 20, foir: 50 }

export function EligibilityCalculator({ def }: { def: CalculatorDef }) {
  const [income, setIncome] = useState(ELIG_DEFAULTS.income)
  const [existing, setExisting] = useState(ELIG_DEFAULTS.existing)
  const [rate, setRate] = useState(ELIG_DEFAULTS.rate)
  const [years, setYears] = useState(ELIG_DEFAULTS.years)
  const [foir, setFoir] = useState(ELIG_DEFAULTS.foir)
  const valid = isValid(income, 5000, 5000000) && isValid(existing, 0, 5000000) && isValid(rate, 0, 24) && isValid(years, 1, 30) && isValid(foir, 20, 75)
  const r = useMemo(() => eligibility(valid ? income : 0, existing, rate, years * 12, foir), [income, existing, rate, years, foir, valid])

  const reset = () => {
    setIncome(ELIG_DEFAULTS.income)
    setExisting(ELIG_DEFAULTS.existing)
    setRate(ELIG_DEFAULTS.rate)
    setYears(ELIG_DEFAULTS.years)
    setFoir(ELIG_DEFAULTS.foir)
  }
  const msg = `Hello, I used the Loan Eligibility Calculator on your website. Net monthly income: ${formatINR(income)}, existing EMIs: ${formatINR(existing)}, indicative eligible loan: ${formatINR(r.eligibleLoan)} with EMI ${formatINR(r.maxEmi)}. Please help me check my actual eligibility.`

  return (
    <CalculatorShell
      loanType={def.loanType}
      amount={r.eligibleLoan}
      onReset={reset}
      whatsappMessage={msg}
      extraNote="Lenders also consider age, credit score, employment stability and property value, which this estimate does not include."
      inputs={
        <>
          <SliderField label="Net monthly income (all applicants)" unit="inr" value={income} onChange={setIncome} min={5000} max={5000000} step={1000} />
          <SliderField label="Existing monthly EMIs" unit="inr" value={existing} onChange={setExisting} min={0} max={5000000} step={500} />
          <SliderField label="Expected interest rate (p.a.)" unit="pct" value={rate} onChange={setRate} min={0} max={24} step={0.05} />
          <SliderField label="Loan tenure" unit="years" value={years} onChange={setYears} min={1} max={30} step={1} />
          <SliderField label="Share of income allowed for EMIs (FOIR)" unit="pct" value={foir} onChange={setFoir} min={20} max={75} step={1} hint="Lender policy" />
        </>
      }
      results={
        valid ? (
          r.eligibleLoan > 0 ? (
            <>
              <Stat label="Indicative eligible loan amount" value={formatINR(r.eligibleLoan)} highlight />
              <div className="grid grid-cols-2 gap-3">
                <Stat label="Affordable EMI" value={formatINR(r.maxEmi)} />
                <Stat label="Tenure" value={`${years} yrs`} />
                <Stat label="Total interest" value={formatINR(r.emiResult.totalInterest)} />
                <Stat label="Total repayment" value={formatINR(r.emiResult.totalPayment)} />
              </div>
            </>
          ) : (
            <p className="rounded-xl bg-gold-50 p-4 text-sm text-ink-soft">Existing EMIs already use the allowed share of income. Reducing existing obligations or adding a co-applicant may help.</p>
          )
        ) : (
          <InvalidNote />
        )
      }
      charts={valid && r.eligibleLoan > 0 && <EmiCharts result={r.emiResult} />}
    />
  )
}

// ---------------- Prepayment ----------------

const PRE_DEFAULTS = { amount: 3000000, rate: 8.5, years: 20, after: 36, prepay: 300000 }

export function PrepaymentCalculator({ def }: { def: CalculatorDef }) {
  const [amount, setAmount] = useState(PRE_DEFAULTS.amount)
  const [rate, setRate] = useState(PRE_DEFAULTS.rate)
  const [years, setYears] = useState(PRE_DEFAULTS.years)
  const [after, setAfter] = useState(PRE_DEFAULTS.after)
  const [prepay, setPrepay] = useState(PRE_DEFAULTS.prepay)
  const [mode, setMode] = useState<'tenure' | 'emi'>('tenure')
  const months = years * 12
  const valid = isValid(amount, 100000, 100000000) && isValid(rate, 0, 24) && isValid(years, 1, 30) && isValid(after, 0, months - 1) && isValid(prepay, 0, amount)
  const r = useMemo(() => (valid ? prepayment(amount, rate, months, after, prepay, mode) : null), [amount, rate, months, after, prepay, mode, valid])

  const reset = () => {
    setAmount(PRE_DEFAULTS.amount)
    setRate(PRE_DEFAULTS.rate)
    setYears(PRE_DEFAULTS.years)
    setAfter(PRE_DEFAULTS.after)
    setPrepay(PRE_DEFAULTS.prepay)
    setMode('tenure')
  }
  const msg = `Hello, I used the Loan Prepayment Calculator on your website. Loan: ${formatINR(amount)} at ${rate}% for ${years} years, prepaying ${formatINR(prepay)} after ${after} EMIs. Estimated interest saved: ${formatINR(r?.interestSaved ?? 0)}. I would like advice on prepayment.`

  return (
    <CalculatorShell
      loanType={def.loanType}
      amount={amount}
      onReset={reset}
      whatsappMessage={msg}
      extraNote="Check your loan agreement for any prepayment charges, which are not included here."
      inputs={
        <>
          <SliderField label="Original loan amount" unit="inr" value={amount} onChange={setAmount} min={100000} max={100000000} step={50000} />
          <SliderField label="Interest rate (p.a.)" unit="pct" value={rate} onChange={setRate} min={0} max={24} step={0.05} />
          <SliderField label="Original tenure" unit="years" value={years} onChange={setYears} min={1} max={30} step={1} />
          <SliderField label="Prepayment after (EMIs paid)" unit="months" value={after} onChange={setAfter} min={0} max={Math.max(months - 1, 1)} step={1} />
          <SliderField label="Prepayment amount" unit="inr" value={prepay} onChange={setPrepay} min={0} max={amount > 0 ? amount : 100000} step={10000} />
          <Toggle label="After prepayment" value={mode} onChange={(v) => setMode(v as 'tenure' | 'emi')} options={[{ value: 'tenure', label: 'Reduce tenure' }, { value: 'emi', label: 'Reduce EMI' }]} />
        </>
      }
      results={
        r ? (
          <>
            <Stat label="Estimated interest saved" value={formatINR(r.interestSaved)} highlight />
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Current EMI" value={formatINR(r.original.emi)} />
              <Stat label={mode === 'emi' ? 'New EMI' : 'EMI (unchanged)'} value={formatINR(r.newEmi)} />
              <Stat label="Outstanding at prepayment" value={formatINR(r.outstandingAtPrepayment)} />
              <Stat label="Balance after prepayment" value={formatINR(r.newBalance)} />
              <Stat label="Remaining tenure" value={formatMonths(r.newRemainingMonths)} sub={mode === 'tenure' ? `${formatMonths(r.monthsSaved)} sooner` : 'unchanged'} />
              <Stat label="Total interest (new)" value={formatINR(r.newTotalInterest)} sub={`was ${formatINR(r.original.totalInterest)}`} />
            </div>
          </>
        ) : (
          <InvalidNote />
        )
      }
      charts={
        r && (
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Total interest: without vs with prepayment">
              <StackedBarChart
                title="Total interest comparison"
                series={[{ label: 'Total interest', color: COLORS.interest }]}
                data={[
                  { label: 'Without', values: [r.original.totalInterest] },
                  { label: 'With prepayment', values: [r.newTotalInterest] },
                ]}
              />
            </ChartCard>
            <ChartCard title="Original loan: principal vs interest">
              <DonutChart
                size={180}
                data={[
                  { label: 'Principal', value: r.original.principal, color: COLORS.principal },
                  { label: 'Interest (with prepayment)', value: r.newTotalInterest, color: COLORS.interest },
                  { label: 'Interest saved', value: r.interestSaved, color: COLORS.alt },
                ]}
              />
            </ChartCard>
          </div>
        )
      }
    />
  )
}

// ---------------- Interest rate ----------------

const RATE_DEFAULTS = { amount: 2500000, emi: 22000, years: 20 }

export function InterestRateCalculator({ def }: { def: CalculatorDef }) {
  const [amount, setAmount] = useState(RATE_DEFAULTS.amount)
  const [emi, setEmi] = useState(RATE_DEFAULTS.emi)
  const [years, setYears] = useState(RATE_DEFAULTS.years)
  const valid = isValid(amount, 10000, 100000000) && isValid(emi, 100, 10000000) && isValid(years, 1, 30)
  const rate = useMemo(() => (valid ? solveRate(amount, emi, years * 12) : NaN), [amount, emi, years, valid])
  const result = useMemo(() => (Number.isFinite(rate) ? amortise(amount, rate, years * 12) : amortise(0, 0, 0)), [amount, rate, years])

  const reset = () => {
    setAmount(RATE_DEFAULTS.amount)
    setEmi(RATE_DEFAULTS.emi)
    setYears(RATE_DEFAULTS.years)
  }
  const msg = `Hello, I used the Interest Rate Calculator on your website. Loan: ${formatINR(amount)}, EMI: ${formatINR(emi)}, tenure: ${years} years, implied rate: ${Number.isFinite(rate) ? rate.toFixed(2) : '-'}% p.a. Could you check whether a better rate is possible for me?`

  return (
    <CalculatorShell
      loanType={def.loanType}
      amount={amount}
      onReset={reset}
      whatsappMessage={msg}
      extraNote="The implied rate is the reducing-balance annual rate that matches these figures; it excludes fees and insurance."
      inputs={
        <>
          <SliderField label="Loan amount" unit="inr" value={amount} onChange={setAmount} min={10000} max={100000000} step={10000} />
          <SliderField label="Monthly EMI" unit="inr" value={emi} onChange={setEmi} min={100} max={10000000} step={100} />
          <SliderField label="Loan tenure" unit="years" value={years} onChange={setYears} min={1} max={30} step={1} />
        </>
      }
      results={
        !valid ? (
          <InvalidNote />
        ) : Number.isFinite(rate) ? (
          <>
            <Stat label="Implied interest rate" value={`${rate.toFixed(2)}% p.a.`} highlight sub={`${(rate / 12).toFixed(3)}% per month`} />
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Total interest" value={formatINR(result.totalInterest)} />
              <Stat label="Total repayment" value={formatINR(result.totalPayment)} />
            </div>
          </>
        ) : (
          <p className="rounded-xl bg-gold-50 p-4 text-sm text-ink-soft">These figures don’t produce a valid rate. The EMIs over the tenure must at least repay the loan amount, and the implied rate must be under 100% p.a.</p>
        )
      }
      charts={valid && Number.isFinite(rate) && <EmiCharts result={result} />}
    />
  )
}

// ---------------- Balance transfer ----------------

const BT_DEFAULTS = { outstanding: 2500000, current: 9.5, proposed: 8.5, years: 15, fee: 0.5, other: 10000 }

export function BalanceTransferCalculator({ def }: { def: CalculatorDef }) {
  const [outstanding, setOutstanding] = useState(BT_DEFAULTS.outstanding)
  const [current, setCurrent] = useState(BT_DEFAULTS.current)
  const [proposed, setProposed] = useState(BT_DEFAULTS.proposed)
  const [years, setYears] = useState(BT_DEFAULTS.years)
  const [fee, setFee] = useState(BT_DEFAULTS.fee)
  const [other, setOther] = useState(BT_DEFAULTS.other)
  const valid = isValid(outstanding, 100000, 100000000) && isValid(current, 0, 24) && isValid(proposed, 0, 24) && isValid(years, 1, 30) && isValid(fee, 0, 5) && isValid(other, 0, 1000000)
  const r = useMemo(() => (valid ? balanceTransfer(outstanding, current, proposed, years * 12, fee, other) : null), [outstanding, current, proposed, years, fee, other, valid])

  const reset = () => {
    setOutstanding(BT_DEFAULTS.outstanding)
    setCurrent(BT_DEFAULTS.current)
    setProposed(BT_DEFAULTS.proposed)
    setYears(BT_DEFAULTS.years)
    setFee(BT_DEFAULTS.fee)
    setOther(BT_DEFAULTS.other)
  }
  const msg = `Hello, I used the Balance Transfer Savings Calculator on your website. Outstanding: ${formatINR(outstanding)} at ${current}%, remaining ${years} years. At ${proposed}% the estimated net saving is ${formatINR(r?.netSavings ?? 0)} and new EMI ${formatINR(r?.newEmi ?? 0)}. I would like to explore a balance transfer.`

  return (
    <CalculatorShell
      loanType={def.loanType}
      amount={outstanding}
      onReset={reset}
      whatsappMessage={msg}
      inputs={
        <>
          <SliderField label="Outstanding loan amount" unit="inr" value={outstanding} onChange={setOutstanding} min={100000} max={100000000} step={50000} />
          <SliderField label="Current interest rate (p.a.)" unit="pct" value={current} onChange={setCurrent} min={0} max={24} step={0.05} />
          <SliderField label="New interest rate offered (p.a.)" unit="pct" value={proposed} onChange={setProposed} min={0} max={24} step={0.05} />
          <SliderField label="Remaining tenure" unit="years" value={years} onChange={setYears} min={1} max={30} step={1} />
          <SliderField label="New lender processing fee" unit="pct" value={fee} onChange={setFee} min={0} max={5} step={0.05} />
          <SliderField label="Other transfer costs (legal, stamp duty, etc.)" unit="inr" value={other} onChange={setOther} min={0} max={1000000} step={1000} />
        </>
      }
      results={
        r ? (
          <>
            <Stat label={r.netSavings >= 0 ? 'Estimated net savings' : 'Estimated net loss'} value={formatINR(Math.abs(r.netSavings))} highlight sub="after transfer costs" />
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Current EMI" value={formatINR(r.currentEmi)} />
              <Stat label="New EMI" value={formatINR(r.newEmi)} sub={`${formatINR(Math.abs(r.monthlySavings))} ${r.monthlySavings >= 0 ? 'less' : 'more'} / month`} />
              <Stat label="Interest – current lender" value={formatINR(r.currentInterest)} />
              <Stat label="Interest – new lender" value={formatINR(r.newInterest)} />
            </div>
            <Stat label="Total transfer costs" value={formatINR(r.transferCosts)} />
          </>
        ) : (
          <InvalidNote />
        )
      }
      charts={
        r && (
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Total cost comparison">
              <StackedBarChart
                title="Total cost comparison"
                series={[
                  { label: 'Principal', color: COLORS.principal },
                  { label: 'Interest', color: COLORS.interest },
                  { label: 'Transfer costs', color: COLORS.other },
                ]}
                data={[
                  { label: 'Stay with current', values: [outstanding, r.currentInterest, 0] },
                  { label: 'Transfer', values: [outstanding, r.newInterest, r.transferCosts] },
                ]}
              />
            </ChartCard>
            <ChartCard title="After transfer: principal vs interest">
              <DonutChart size={180} data={[
                { label: 'Principal', value: outstanding, color: COLORS.principal },
                { label: 'Interest', value: r.newInterest, color: COLORS.interest },
                { label: 'Transfer costs', value: r.transferCosts, color: COLORS.other },
              ]} />
            </ChartCard>
          </div>
        )
      }
    />
  )
}

// ---------------- Stamp duty ----------------

export function StampDutyCalculator({ def }: { def: CalculatorDef }) {
  const [state, setState] = useState(STATE_RATES[0].state)
  const preset = STATE_RATES.find((s) => s.state === state) ?? STATE_RATES[0]
  const [value, setValue] = useState(5000000)
  const [stamp, setStamp] = useState(preset.stampDutyPct)
  const [reg, setReg] = useState(preset.registrationPct)
  const [other, setOther] = useState(0)

  const pickState = (s: string) => {
    const p = STATE_RATES.find((x) => x.state === s) ?? STATE_RATES[0]
    setState(p.state)
    setStamp(p.stampDutyPct)
    setReg(p.registrationPct)
  }
  const valid = isValid(value, 100000, 500000000) && isValid(stamp, 0, 15) && isValid(reg, 0, 10) && isValid(other, 0, 10000000)
  const r = estimateStampDuty(valid ? value : 0, stamp, reg, preset.registrationCap, other)

  const reset = () => {
    pickState(STATE_RATES[0].state)
    setValue(5000000)
    setOther(0)
  }
  const msg = `Hello, I used the Stamp Duty Estimator on your website for a ${formatINR(value)} property in ${state}. Estimated stamp duty and registration: ${formatINR(r.total)}. I would like help with a property purchase loan.`

  return (
    <CalculatorShell
      loanType={def.loanType}
      amount={value}
      onReset={reset}
      whatsappMessage={msg}
      extraNote={<><strong className="text-navy-900">Verify actual charges with the {state === 'Other / custom' ? 'relevant state' : state} registration / stamps authority.</strong> Rates are indicative, change from time to time, and may depend on guideline value, buyer category, location, surcharges and cess.</>}
      inputs={
        <>
          <SelectField label="State" value={state} onChange={pickState} options={STATE_RATES.map((s) => s.state)} />
          {preset.note && <p className="-mt-4 text-xs text-ink-soft">{preset.note}</p>}
          <SliderField label="Property value (higher of guideline value and sale price)" unit="inr" value={value} onChange={setValue} min={100000} max={500000000} step={50000} />
          <SliderField label="Stamp duty rate" unit="pct" value={stamp} onChange={setStamp} min={0} max={15} step={0.1} hint="editable" />
          <SliderField label="Registration fee rate" unit="pct" value={reg} onChange={setReg} min={0} max={10} step={0.1} hint={preset.registrationCap ? `capped at ${formatINR(preset.registrationCap)}` : 'editable'} />
          <SliderField label="Other charges (optional)" unit="inr" value={other} onChange={setOther} min={0} max={10000000} step={1000} />
        </>
      }
      results={
        valid ? (
          <>
            <Stat label="Estimated stamp duty + registration" value={formatINR(r.total)} highlight />
            <div className="grid grid-cols-2 gap-3">
              <Stat label={`Stamp duty (${stamp}%)`} value={formatINR(r.stampDuty)} />
              <Stat label={`Registration (${reg}%)`} value={formatINR(r.registration)} />
              <Stat label="Other charges" value={formatINR(r.other)} />
              <Stat label="Property + charges" value={formatINR(r.totalWithProperty)} />
            </div>
          </>
        ) : (
          <InvalidNote />
        )
      }
      charts={
        valid && (
          <ChartCard title="Cost breakdown">
            <DonutChart
              data={[
                { label: 'Stamp duty', value: r.stampDuty, color: COLORS.principal },
                { label: 'Registration fee', value: r.registration, color: COLORS.interest },
                { label: 'Other charges', value: r.other, color: COLORS.other },
              ]}
              centerLabel="Total charges"
              centerValue={formatINR(r.total)}
            />
          </ChartCard>
        )
      }
    />
  )
}

export function CalculatorView({ def }: { def: CalculatorDef }) {
  switch (def.kind) {
    case 'emi':
      return <EmiCalculator def={def as CalculatorDef & { preset: EmiPreset }} />
    case 'eligibility':
      return <EligibilityCalculator def={def} />
    case 'prepayment':
      return <PrepaymentCalculator def={def} />
    case 'rate':
      return <InterestRateCalculator def={def} />
    case 'transfer':
      return <BalanceTransferCalculator def={def} />
    case 'stamp':
      return <StampDutyCalculator def={def} />
  }
}
