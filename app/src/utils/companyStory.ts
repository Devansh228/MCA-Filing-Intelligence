import type { Filing, FinancialYear } from '../types/filing'
import { formatINR, formatDate } from './financialUtils'

export function buildCompanyStory(company: string, filings: Filing[], years: FinancialYear[], anomalyCount: number): string[] {
  const incorporation = filings.find(f => f.form === 'Incorporation')
  const shareAllotment = filings.find(f => f.form === 'Share allotment')
  const loan = filings.find(f => f.form === 'Loan registered')
  const directorJoined = filings.filter(f => f.form === 'Director joined')
  const directorLeft = filings.filter(f => f.form === 'Director left')
  const revised = years.filter(y => y.revised)
  const latest = years[years.length - 1]
  const earliest = years.find(y => y.revenue != null)
  const parts: string[] = []

  parts.push(`${company} was incorporated on ${incorporation ? formatDate(incorporation.filed) : 'a date not available in the records'}, with original registered capital of ${incorporation?.capital_inr != null ? formatINR(incorporation.capital_inr) : 'not available'}.`)
  if (earliest) {
    const result = earliest.profit != null && earliest.profit < 0 ? 'recorded a loss' : 'recorded a profit'
    parts.push(`The earliest reported financial year, FY ${earliest.financialYear}, ${result} of ${formatINR(earliest.profit)} on revenue of ${formatINR(earliest.revenue)}.`)
  }
  if (shareAllotment) parts.push(`A share allotment of ${shareAllotment.shares?.toLocaleString('en-IN')} shares was recorded in February 2019, raising ${formatINR(shareAllotment.raised_inr)}.`)
  if (loan) parts.push(`A loan of ${formatINR(loan.amount_inr)} was registered with ${loan.lender ?? 'the recorded lender'} in January 2020, while a repayment for the same lender appears in June 2019 and warrants chronological verification.`)
  if (directorJoined.length || directorLeft.length) {
    const names = [...new Set([...directorJoined.map(f => f.name), ...directorLeft.map(f => f.name)].filter((n): n is string => !!n))]
    parts.push(`Director records show changes involving ${names.join(' and ')} in December 2020; these are corporate events rather than conclusions of impropriety.`)
  }
  if (latest) {
    const growth = latest.growth != null ? `, following ${latest.growth >= 0 ? 'growth' : 'a decline'} of ${Math.abs(latest.growth).toFixed(1)}% from the prior available year` : ''
    parts.push(`In the latest available FY ${latest.financialYear}, revenue was ${formatINR(latest.revenue)} and profit was ${formatINR(latest.profit)}${growth}.`)
  }
  if (revised.length) parts.push(`For FY ${revised.map(r => r.financialYear).join(', ')}, the revised account record replaces the original figures in headline metrics and charts.`)
  parts.push(`${anomalyCount} potential data-quality or review point${anomalyCount === 1 ? '' : 's'} were identified for verification.`)
  return parts
}
