/**
 * Shared formatting helpers.
 *
 * `rupees` lived privately inside Cards.tsx until a second page needed it.
 * Indian digit grouping (1,20,000 rather than 120,000) is the whole reason this
 * is a function at all.
 */

export function rupees(n: number): string {
  return `₹${n.toLocaleString('en-IN')}`
}

/** "Verified Aug 2026" from an ISO date, for prices checked against a live listing. */
export function verifiedMonth(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}
