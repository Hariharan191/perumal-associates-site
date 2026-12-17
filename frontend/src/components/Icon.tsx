import { Briefcase, Building, Building2, HardHat, House, KeyRound, Landmark, Repeat, TrendingUp, User, type LucideProps } from 'lucide-react'
import type { IconName } from '../data/loans'

const map = {
  home: House,
  landmark: Landmark,
  building: Building,
  user: User,
  briefcase: Briefcase,
  key: KeyRound,
  repeat: Repeat,
  trendingUp: TrendingUp,
  building2: Building2,
  hardHat: HardHat,
} satisfies Record<IconName, unknown>

export function LoanIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = map[name]
  return <C aria-hidden="true" {...props} />
}
