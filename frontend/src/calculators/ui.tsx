import { RotateCcw } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { EnquireButton } from '../components/EnquireButton'
import { Disclaimer } from '../components/Disclaimer'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { formatINRCompact } from '../services/format'
import { CALCULATOR_DISCLAIMER } from './registry'

export const COLORS = {
  principal: '#173d61',
  interest: '#b4924f',
  other: '#6e1f2a',
  alt: '#7fa3c7',
}

type Unit = 'inr' | 'pct' | 'years' | 'months'

export function isValid(v: number, min: number, max: number) {
  return Number.isFinite(v) && v >= min && v <= max
}

/** Number input + range slider pair with inline validation. */
export function SliderField({ label, value, onChange, min, max, step, unit, hint }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; step: number; unit: Unit; hint?: string }) {
  const id = useId()
  const valid = isValid(value, min, max)
  const fill = valid ? ((value - min) / (max - min)) * 100 : 0
  const prefix = unit === 'inr' ? '₹' : ''
  const suffix = unit === 'pct' ? '%' : unit === 'years' ? 'yrs' : unit === 'months' ? 'mo' : ''
  const fmt = (n: number) => (unit === 'inr' ? formatINRCompact(n) : `${n}${suffix ? ` ${suffix}` : ''}`)
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-navy-900">{label}</label>
        <div className={`flex items-center rounded-lg border bg-white px-2.5 py-1 focus-within:ring-2 focus-within:ring-navy-700/15 ${valid ? 'border-navy-900/15' : 'border-maroon-700/60'}`}>
          {prefix && <span className="text-sm text-ink-soft">{prefix}</span>}
          <input
            id={id}
            type="number"
            inputMode="decimal"
            className="w-28 bg-transparent text-right text-sm font-semibold text-navy-900 outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            value={Number.isFinite(value) ? value : ''}
            min={min}
            max={max}
            step={step}
            aria-invalid={!valid}
            aria-describedby={`${id}-help`}
            onChange={(e) => onChange(e.target.value === '' ? NaN : Number(e.target.value))}
          />
          {suffix && <span className="ml-1 text-sm text-ink-soft">{suffix}</span>}
        </div>
      </div>
      <input
        type="range"
        className="slider"
        min={min}
        max={max}
        step={step}
        value={valid ? value : min}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ ['--fill' as string]: `${fill}%` }}
        aria-label={`${label} slider`}
      />
      <div id={`${id}-help`} className="mt-1 flex justify-between text-xs text-ink-soft">
        {valid ? (
          <>
            <span>{fmt(min)}</span>
            {hint && <span>{hint}</span>}
            <span>{fmt(max)}</span>
          </>
        ) : (
          <span className="text-maroon-700">Enter a value between {fmt(min)} and {fmt(max)}.</span>
        )}
      </div>
    </div>
  )
}

export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <select id={id} className="field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  )
}

export function Toggle({ label, options, value, onChange }: { label: string; options: { value: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <div className="inline-flex rounded-full bg-navy-50 p-1">
        {options.map((o) => (
          <label key={o.value} className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${value === o.value ? 'bg-white text-navy-900 shadow-sm' : 'text-ink-soft'}`}>
            <input type="radio" className="sr-only" checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export function Stat({ label, value, highlight = false, sub }: { label: string; value: string; highlight?: boolean; sub?: string }) {
  return (
    <div className={`rounded-xl p-4 ${highlight ? 'bg-navy-800 text-white' : 'bg-navy-50'}`}>
      <div className={`text-xs font-medium ${highlight ? 'text-white/70' : 'text-ink-soft'}`}>{label}</div>
      <div className={`mt-1 font-display text-xl font-semibold sm:text-2xl ${highlight ? 'text-gold-400' : 'text-navy-900'}`} aria-live="polite">{value}</div>
      {sub && <div className={`mt-0.5 text-xs ${highlight ? 'text-white/60' : 'text-ink-soft'}`}>{sub}</div>}
    </div>
  )
}

/** Common two-column calculator layout with actions and the indicative-estimate disclaimer. */
export function CalculatorShell({ inputs, results, charts, onReset, loanType, amount, whatsappMessage, extraNote }: { inputs: ReactNode; results: ReactNode; charts?: ReactNode; onReset: () => void; loanType: string; amount?: number; whatsappMessage: string; extraNote?: ReactNode }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="card space-y-7 p-6 sm:p-8 lg:col-span-3">
          {inputs}
          <div className="flex flex-wrap gap-3 border-t border-navy-900/10 pt-6">
            <button type="button" onClick={onReset} className="btn btn-outline"><RotateCcw className="h-4 w-4" aria-hidden="true" />Reset</button>
            <EnquireButton loanType={loanType} amount={amount} />
            <WhatsAppButton message={whatsappMessage} label="Discuss on WhatsApp" />
          </div>
        </div>
        <div className="card p-6 sm:p-8 lg:col-span-2">
          <h2 className="font-sans text-sm font-semibold tracking-[0.14em] text-gold-600 uppercase">Your estimate</h2>
          <div className="mt-4 space-y-3">{results}</div>
        </div>
      </div>
      {charts}
      <Disclaimer>
        <strong className="text-navy-900">Indicative estimate only.</strong> {CALCULATOR_DISCLAIMER}
        {extraNote && <> {extraNote}</>}
      </Disclaimer>
    </div>
  )
}

export function ChartCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card p-6 sm:p-8">
      <h3 className="mb-6 text-lg">{title}</h3>
      {children}
    </div>
  )
}
