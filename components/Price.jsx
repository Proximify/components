import { useWebsite } from '@uniweb/kit'

// A price, in the page's language and the site's currency: a product's (`@std/product` holds it as
// a number), an order's total, an estimate. A business prices in one currency, so it is the site's —
// `placeholders.currency` in site.yml, set once for every section that shows a price — and US dollars
// when the site sets none.

const DEFAULT_CURRENCY = 'USD'

export function siteCurrency(website) {
  const code = website?.config?.placeholders?.currency
  return typeof code === 'string' && code.trim() ? code.trim().toUpperCase() : DEFAULT_CURRENCY
}

// With the currency's narrow symbol, so a Canadian site shows $28, not CA$28. A whole amount is
// written without its cents, as a menu writes it ("$28", and still "$4.50"), unless `cents` asks
// for them, as an order does when any of its prices has some; `whole` writes any amount in whole
// units, as an estimate does ("$1,250", "1 250 $" in French). A price written as text is shown as
// written.
export function formatPrice(value, currency = DEFAULT_CURRENCY, locale, { cents = false, whole: rounded = false } = {}) {
  if (value == null || value === '') return ''
  const amount = typeof value === 'number' ? value : Number(value)
  if (!Number.isFinite(amount)) return String(value)
  const whole = rounded || (!cents && Number.isInteger(amount)) ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {}
  try {
    return new Intl.NumberFormat(locale || undefined, { style: 'currency', currency, currencyDisplay: 'narrowSymbol', ...whole }).format(amount)
  } catch {
    return rounded ? String(Math.round(amount)) : String(value)
  }
}

// The page's way of writing a price: `price(4.5)` is "$4.50".
export function usePrice() {
  const { website } = useWebsite()
  const locale = website?.getActiveLocale?.()
  const currency = siteCurrency(website)
  return (value, options) => formatPrice(value, currency, locale, options)
}

// A product's price and what it buys, "$4.50 per loaf": the price in the caller's type, its unit small.
// A price written as a phrase, longer than the line it stands on, wraps as any words do.
export default function Price({ product, price, className = '', priceClassName = '' }) {
  const text = price(product?.price)
  if (!text) return null
  return (
    <span className={className}>
      <span className={priceClassName}>{text}</span>
      {product.unit ? <span className="fit-small"> {product.unit}</span> : null}
    </span>
  )
}
