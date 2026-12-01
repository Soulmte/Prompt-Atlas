import assert from 'node:assert/strict'
import test from 'node:test'
import { getPhoneScale } from '../docs/.vitepress/theme/phoneSimulatorLayout.mjs'

const OUTER_WIDTH = 393
const OUTER_HEIGHT = 830

test('thumbnail scale makes the device 44% of the landscape stage width', () => {
  const stageWidth = 320
  const scale = getPhoneScale('thumbnail', stageWidth)

  assert.ok(Math.abs(scale * OUTER_WIDTH - stageWidth * 0.44) < 0.001)
})

test('detail scale fits both maximum device width and height', () => {
  const scale = getPhoneScale('detail', 900)

  assert.ok(scale * OUTER_WIDTH <= 300)
  assert.ok(scale * OUTER_HEIGHT <= 650)
})

test('detail scale shrinks proportionally to a narrow stage', () => {
  const stageWidth = 375
  const scale = getPhoneScale('detail', stageWidth)

  assert.ok(scale * OUTER_WIDTH <= stageWidth - 32)
  assert.ok(scale * OUTER_HEIGHT <= 650)
})

test('invalid stage widths produce zero scale', () => {
  assert.equal(getPhoneScale('detail', 0), 0)
  assert.equal(getPhoneScale('thumbnail', Number.NaN), 0)
})
