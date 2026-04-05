const kwachaFormatter = new Intl.NumberFormat('en-MW', {
  maximumFractionDigits: 0,
})

export function formatMkw(amount) {
  return `MKW ${kwachaFormatter.format(Number(amount) || 0)}`
}
