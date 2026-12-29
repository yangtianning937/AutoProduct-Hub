import { describe, it, expect } from 'vitest'
import { initial } from '../src/data/demo'
import { compare, ordered, transition, canMove, csv, stages } from '../src/domain'
describe('AU trim comparison', () => {
  const { cars } = initial()
  it('includes all five groups, and preserves false equipment values', () => {
    expect(compare(cars.slice(0, 3))).toHaveLength(5)
    expect(compare(cars.slice(0, 3), true).flatMap((g) => g.keys)).toContain('blind')
    expect(cars[0].blind).toBe(false)
  })
  it('looks beyond the first two variants for differences', () => {
    const keys = compare([cars[0], cars[3], cars[4]], true).flatMap((g) => g.keys)
    expect(keys).toContain('height')
    expect(keys).not.toContain('width')
    expect(keys).not.toContain('acc')
  })
  it('hides identical rows and empty groups', () =>
    expect(compare([cars[0], { ...cars[0] }], true)).toEqual([]))
  it('keeps the brochure WLTP and body width bases', () => {
    expect(cars[2].range).toBe(310)
    expect(cars[0].width).toBe(1836)
    expect(cars[4].height).toBe(1516)
  })
})
describe('Priority and linkage', () => {
  it('sorts P0 first, then ascending numeric ID without mutating the input', () => {
    const row = initial().requirements[0]
    const items = [
      { ...row, priority: 'P2' },
      { ...row, id: 'RQ-10' },
      { ...row, priority: 'P1' },
      { ...row, id: 'RQ-2' },
    ]
    expect(ordered(items).map((w) => w.priority)).toEqual(['P0', 'P0', 'P1', 'P2'])
    expect(ordered(items)[0].id).toBe('RQ-2')
    expect(items[0].priority).toBe('P2')
  })
  it('links the same variant and keeps draft changes separate from reference data', () => {
    const db = initial()
    for (const req of db.requirements.filter((r) => r.origin))
      expect(db.feedback.find((w) => w.id === req.origin)?.car).toBe(req.car)
    db.cars[0].price = 1
    expect(initial().cars[0].price).toBe(38990)
  })
})
for (const kind of ['feedback', 'requirements'] as const) {
  describe(kind + ' workflow', () => {
    it('permits only adjacent forward and backward steps', () => {
      const size = stages[kind].length
      for (let i = 0; i < size; i++)
        for (let j = -1; j <= size; j++) {
          expect(canMove(kind, i, j)).toBe(j >= 0 && j < size && (j === i + 1 || j === i - 1))
        }
    })
    it('logs movement and rejects skipping, negative or fractional stages', () => {
      const item = { ...initial()[kind][0], stage: 0 }
      const moved = transition(kind, item, 1, 'time')
      expect(moved.stage).toBe(1)
      expect(moved.history.at(-1)).toBe('time · ' + stages[kind][1])
      expect(item.stage).toBe(0)
      for (const next of [2, -1, 0.5]) expect(() => transition(kind, item, next, 'time')).toThrow()
    })
  })
}
it('exports Unicode, quotes, embedded line breaks and neutralised formula prefixes', () => {
  expect(csv([['中文', 'a,b"c\n', ' =1+2']])).toBe('\ufeff"中文","a,b""c\n","\' =1+2"')
})
