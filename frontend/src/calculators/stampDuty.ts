/**
 * Indicative stamp duty and registration rates for property sale deeds.
 *
 * These are general reference values only. Rates change, and many states apply
 * concessions (e.g. for women buyers), surcharges, cess, guideline-value rules and
 * fee caps. Users can edit the rates in the estimator, and the UI tells them to
 * verify actual charges with the relevant state registration authority.
 */
export interface StateRate {
  state: string
  stampDutyPct: number
  registrationPct: number
  /** Optional cap on the registration fee, in rupees */
  registrationCap?: number
  note?: string
}

export const STATE_RATES: StateRate[] = [
  { state: 'Tamil Nadu', stampDutyPct: 7, registrationPct: 2, note: 'Calculated on the higher of guideline value and consideration, as per TN rules.' },
  { state: 'Karnataka', stampDutyPct: 5, registrationPct: 1, note: 'Additional surcharge and cess may apply; lower rates for some property values.' },
  { state: 'Kerala', stampDutyPct: 8, registrationPct: 2 },
  { state: 'Andhra Pradesh', stampDutyPct: 5, registrationPct: 1, note: 'Transfer duty may apply in addition.' },
  { state: 'Telangana', stampDutyPct: 5.5, registrationPct: 0.5, note: 'Includes transfer duty in stamp duty; mutation charges may apply.' },
  { state: 'Puducherry', stampDutyPct: 7, registrationPct: 1 },
  { state: 'Maharashtra', stampDutyPct: 6, registrationPct: 1, registrationCap: 30000, note: 'Rate varies by area (metro cess / local body levies).' },
  { state: 'Delhi', stampDutyPct: 6, registrationPct: 1, note: 'Concessional stamp duty applies for women buyers.' },
  { state: 'Gujarat', stampDutyPct: 4.9, registrationPct: 1 },
  { state: 'Other / custom', stampDutyPct: 5, registrationPct: 1, note: 'Enter the rates applicable in your state.' },
]

export interface StampDutyResult {
  stampDuty: number
  registration: number
  other: number
  total: number
  totalWithProperty: number
}

export function estimateStampDuty(value: number, stampPct: number, regPct: number, regCap: number | undefined, other: number): StampDutyResult {
  const v = Number.isFinite(value) && value > 0 ? value : 0
  const stampDuty = (v * Math.max(stampPct, 0)) / 100
  let registration = (v * Math.max(regPct, 0)) / 100
  if (regCap && regCap > 0) registration = Math.min(registration, regCap)
  const o = Number.isFinite(other) && other > 0 ? other : 0
  const total = stampDuty + registration + o
  return { stampDuty, registration, other: o, total, totalWithProperty: v + total }
}
