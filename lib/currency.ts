const currencyConfig: Record<string, { locale: string; code: string; symbol: string }> = {
  INR: { locale: "en-IN", code: "INR", symbol: "₹" },
  AUD: { locale: "en-AU", code: "AUD", symbol: "A$" },
}

export function formatCurrency(amount: number, currencyCode: string = "INR"): string {
  const config = currencyConfig[currencyCode]
  if (!config) {
    return new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(amount)
  }
  return new Intl.NumberFormat(config.locale, { style: "currency", currency: config.code }).format(amount)
}
