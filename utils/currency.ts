const CURRENCY_KEY = "user_currency"

export function setUserCurrency(code: string): void {
  localStorage.setItem(CURRENCY_KEY, code)
}

export function getUserCurrency(): string {
  return localStorage.getItem(CURRENCY_KEY) || "INR"
}
