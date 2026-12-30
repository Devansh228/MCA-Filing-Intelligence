import type { Filing, FinancialYear } from '../types/filing'

export function normalizeFinancial(value: number | null | undefined, unit?: string): number | null {
  if (value == null || !Number.isFinite(value)) return null
  if (!unit) return null
  const normalized = unit.toLowerCase().trim()
  if (normalized === 'rupees' || normalized === 'inr') return value
  if (normalized === 'lakhs' || normalized === 'lakh') return value * 100_000
  if (normalized === 'crores' || normalized === 'crore') return value * 10_000_000
  return null
}

export function formatINR(value: number | null | undefined, compact = true): string {
  if (value == null || !Number.isFinite(value)) return 'Not available'
  if (compact && Math.abs(value) >= 100_000) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency', currency: 'INR', notation: 'compact', maximumFractionDigits: 2,
    }).format(value)
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(value)
}

export function normalizeDate(value: string): Date | null {
  if (!value) return null
  let date: Date
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    date = new Date(`${value}T00:00:00`)
  } else if (/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
    const [day, month, year] = value.split('/').map(Number)
    date = new Date(year, month - 1, day)
  } else {
    date = new Date(value)
  }
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatDate(value: string): string {
  const date = normalizeDate(value)
  if (!date) return value
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}

export function filingFingerprint(filing: Filing): string {
  const normalizedDate = normalizeDate(filing.filed)?.toISOString().slice(0, 10) ?? filing.filed
  const entries = Object.entries({ ...filing, filed: normalizedDate }).sort(([a], [b]) => a.localeCompare(b))
  return JSON.stringify(entries)
}

export function deduplicateFilings(filings: Filing[]): Filing[] {
  const seen = new Set<string>()
  return filings.filter(filing => {
    const fingerprint = filingFingerprint(filing)
    if (seen.has(fingerprint)) return false
    seen.add(fingerprint)
    return true
  })
}

export function getFinancialYears(filings: Filing[]): FinancialYear[] {
  const accountRows = deduplicateFilings(filings).filter(f => f.form === 'Accounts' && f.financial_year)
  const years = [...new Set(accountRows.map(f => f.financial_year as string))]
  return years.sort().map(year => {
    const rows = accountRows.filter(f => f.financial_year === year)
    const revised = rows.filter(f => String(f.note ?? '').toLowerCase().includes('revised'))
    const chosen = revised.length
      ? revised.sort((a, b) => (normalizeDate(b.filed)?.getTime() ?? 0) - (normalizeDate(a.filed)?.getTime() ?? 0))[0]
      : rows.sort((a, b) => (normalizeDate(b.filed)?.getTime() ?? 0) - (normalizeDate(a.filed)?.getTime() ?? 0))[0]
    const revenue = normalizeFinancial(chosen?.revenue, chosen?.unit)
    const profit = normalizeFinancial(chosen?.profit, chosen?.unit)
    const margin = revenue != null && revenue !== 0 && profit != null ? (profit / revenue) * 100 : null
    return {
      financialYear: year,
      revenue,
      profit,
      margin,
      growth: null,
      sourceIds: rows.map(r => r.id),
      primaryFilingId: chosen?.id ?? null,
      revised: revised.length > 0,
      unit: chosen?.unit,
    }
  }).map((row, index, all) => {
    if (index === 0 || row.revenue == null) return row
    const previous = all[index - 1]?.revenue
    const growth = previous != null && previous !== 0 ? ((row.revenue - previous) / previous) * 100 : null
    return { ...row, growth }
  })
}
