import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HEARTBEAT_MS, StatsReport } from './stats-sync.ts'

const zero = { passports: 0, sessions: 0, active: 0, toolCalls: 0 }

test('an idle server never reports', () => {
  const r = new StatsReport()
  assert.equal(r.due(zero), null)
})
test('a change is reported once, after the gateway accepted it', () => {
  const r = new StatsReport(), used = { ...zero, toolCalls: 1 }
  const v = r.due(used)
  assert.ok(v)
  assert.equal(r.due(used), v, 'a report the gateway did not accept stays due')
  r.accepted(v)
  assert.equal(r.due(used), null)
  assert.ok(r.due({ ...used, toolCalls: 2 }))
})
test('every counter counts as a change', () => {
  for (const k of ['passports', 'sessions', 'active', 'toolCalls'] as const) assert.ok(new StatsReport().due({ ...zero, [k]: 1 }), k)
})
test('at most one report an hour', () => assert.equal(HEARTBEAT_MS, 3_600_000))
