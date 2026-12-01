const SCREEN_WIDTH = 375
const SCREEN_HEIGHT = 812
const BEZEL = 9
const OUTER_WIDTH = SCREEN_WIDTH + BEZEL * 2
const OUTER_HEIGHT = SCREEN_HEIGHT + BEZEL * 2

/** Returns the uniform scale for the shared phone shell. */
export function getPhoneScale(mode, stageWidth) {
  if (!Number.isFinite(stageWidth) || stageWidth <= 0) return 0

  if (mode === 'thumbnail') {
    return (stageWidth * 0.44) / OUTER_WIDTH
  }

  const availableWidth = Math.min(stageWidth - 32, 300)
  const availableHeight = 650
  if (availableWidth <= 0) return 0

  return Math.min(availableWidth / OUTER_WIDTH, availableHeight / OUTER_HEIGHT)
}
