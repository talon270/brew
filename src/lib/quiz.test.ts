import { describe, expect, it } from 'vitest'
import { buildProfile, DEFAULT_PROFILE } from './quiz'

describe('buildProfile', () => {
  it('applies a single selected choice as before', () => {
    // Choice 0 on 'milk' is Black (milk: 5).
    const p = buildProfile({ milk: [0] }, [], 6000)
    expect(p.milk).toBe(5)
  })

  it('averages an axis across multiple selected choices on the same question', () => {
    // Black (milk: 5) and Milky (milk: 85) both picked → splits the difference,
    // same result 'Depends on my mood' (milk: 50) already gives on its own.
    const p = buildProfile({ milk: [0, 2] }, [], 6000)
    expect(p.milk).toBe(45)
  })

  it('averages every axis a multi-axis question sets, not just one', () => {
    // 'Dark chocolate' (roast 82, body 72, acidity 22) and 'Berries, citrus'
    // (roast 22, body 34, acidity 80) both picked.
    const p = buildProfile({ roast: [0, 2] }, [], 6000)
    expect(p.roast).toBe((82 + 22) / 2)
    expect(p.body).toBe((72 + 34) / 2)
    expect(p.acidity).toBe((22 + 80) / 2)
  })

  it('leaves an unanswered question at the default rather than zero', () => {
    const p = buildProfile({ milk: [0] }, [], 6000)
    expect(p.sweetness).toBe(DEFAULT_PROFILE.sweetness)
  })

  it('treats an empty selection the same as no answer at all', () => {
    const p = buildProfile({ milk: [] }, [], 6000)
    expect(p.milk).toBe(DEFAULT_PROFILE.milk)
  })
})
