// Progress from 0 to 1 between two moments
export const span = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)))

// The same, starting and stopping gently
export const ease = (t, from, to) => {
  const p = span(t, from, to)
  return p * p * (3 - 2 * p)
}

// Text that types itself
export const typed = (text, t, from, perSecond = 45) =>
  text.slice(0, Math.max(0, Math.floor((t - from) * perSecond)))

export const lerp = (a, b, p) => a + (b - a) * p
