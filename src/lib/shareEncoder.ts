import type { MBTIResult } from '../types'

export function encodeResult(result: MBTIResult): string {
  return btoa(encodeURIComponent(JSON.stringify(result)))
}

export function decodeResult(encoded: string): MBTIResult | null {
  try {
    const json = decodeURIComponent(atob(encoded))
    return JSON.parse(json) as MBTIResult
  } catch {
    return null
  }
}
