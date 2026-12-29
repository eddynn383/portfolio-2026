/* WCAG 2.2 contrast ratio between two hex colours */

function luminance(hex: string) {
  const v = hex.replace("#", "")
  const full = v.length === 3 ? v.split("").map((c) => c + c).join("") : v
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** "7.72 : 1 · AAA" */
export function contrastLabel(bg: string, fg: string) {
  const r = contrastRatio(bg, fg)
  const level = r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA Large" : "Fail"
  return `${(Math.floor(r * 100) / 100).toFixed(2)} : 1 · ${level}`
}
