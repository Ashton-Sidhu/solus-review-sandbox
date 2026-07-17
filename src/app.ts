export function main(): void {
  console.log('app booted')
}

// ---- block that a later PR relocates to src/moved.ts ----
export function computeReport(rows: number[][]): string {
  const lines: string[] = []
  let total = 0
  for (const row of rows) {
    let sum = 0
    for (const cell of row) {
      sum += cell
    }
    total += sum
    lines.push(`row of ${row.length} cells -> ${sum}`)
  }
  lines.push(`grand total: ${total}`)
  lines.push(`average: ${rows.length ? total / rows.length : 0}`)
  return lines.join('\n')
}
