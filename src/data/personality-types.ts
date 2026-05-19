import type { MBTIType, PersonalityTypeData } from '../types'
import { personalityTypesNT } from './personality-types-nt'
import { personalityTypesNF } from './personality-types-nf'
import { personalityTypesSJ } from './personality-types-sj'
import { personalityTypesSP } from './personality-types-sp'

export const allPersonalityTypes: PersonalityTypeData[] = [
  ...personalityTypesNT,
  ...personalityTypesNF,
  ...personalityTypesSJ,
  ...personalityTypesSP,
]

export const personalityTypeMap: Record<MBTIType, PersonalityTypeData> = Object.fromEntries(
  allPersonalityTypes.map(t => [t.type, t])
) as Record<MBTIType, PersonalityTypeData>

export function getPersonalityType(type: MBTIType): PersonalityTypeData {
  return personalityTypeMap[type]
}

export const groupColors: Record<string, string> = {
  NT: '#7C3AED',
  NF: '#059669',
  SJ: '#1D4ED8',
  SP: '#D97706',
}

export const groupNames: Record<string, string> = {
  NT: '理性主义者',
  NF: '理想主义者',
  SJ: '守护者',
  SP: '探险家',
}
