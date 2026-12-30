import type { Anomaly, Filing } from '../types/filing'
import { deduplicateFilings, formatINR, getFinancialYears, normalizeDate } from './financialUtils'

export function detectAnomalies(filings: Filing[]): Anomaly[] {
  const anomalies: Anomaly[] = []
  const idGroups = new Map<string, Filing[]>()
  filings.forEach(f => {
    idGroups.set(f.id, [...(idGroups.get(f.id) ?? []), f])
  })
  idGroups.forEach((rows, id) => {
    if (rows.length > 1) {
      const uniqueRows = deduplicateFilings(rows)
      anomalies.push({
        id: `duplicate-${id}`,
        severity: uniqueRows.length === 1 ? 'Low' : 'Medium',
        category: 'Duplicate filing',
        title: uniqueRows.length === 1 ? `Duplicate filing ID ${id}` : `Repeated filing ID ${id}`,
        explanation: uniqueRows.length === 1
          ? `${rows.length} source records have the same filing ID and content after normalizing the date format. They are retained in the source records but counted once in analytics.`
          : 'This filing ID appears more than once with different filed-date formatting or record content.',
        filingIds: [id],
        action: 'Verify the filing ID and filed date against the MCA record.',
      })
    }
  })

  filings.filter(f => f.form === 'Loan repaid').forEach(repay => {
    const repayDate = normalizeDate(repay.filed)
    filings.filter(f => f.form === 'Loan registered' && f.lender === repay.lender).forEach(reg => {
      const regDate = normalizeDate(reg.filed)
      if (repayDate && regDate && repayDate < regDate) {
        anomalies.push({
          id: `sequence-${repay.id}-${reg.id}`,
          severity: 'High',
          category: 'Chronology',
          title: 'Loan repayment precedes registration',
          explanation: `The Sample Bank repayment (${repay.filed}) is dated before the corresponding loan registration (${reg.filed}).`,
          filingIds: [repay.id, reg.id],
          action: 'Confirm both event dates and whether the records describe separate loan transactions.',
        })
      }
    })
  })

  const accounts = deduplicateFilings(filings).filter(f => f.form === 'Accounts')
  accounts.filter(f => f.unit == null).forEach(f => {
    anomalies.push({
      id: `missing-unit-${f.id}`,
      severity: 'Medium',
      category: 'Units',
      title: `Financial unit missing for ${f.id}`,
      explanation: 'This record does not identify a reporting unit, so its financial figures were not assumed or normalized.',
      filingIds: [f.id],
      action: 'Obtain the original filing to confirm its financial unit.',
    })
  })

  const groups = new Map<string, Filing[]>()
  accounts.forEach(f => {
    if (f.financial_year) groups.set(f.financial_year, [...(groups.get(f.financial_year) ?? []), f])
  })
  groups.forEach((rows, year) => {
    if (rows.length > 1) {
      const revised = rows.filter(r => String(r.note ?? '').toLowerCase().includes('revised'))
      anomalies.push({
        id: `multiple-${year}`,
        severity: revised.length ? 'Low' : 'Medium',
        category: revised.length ? 'Revision history' : 'Data inconsistency',
        title: revised.length ? `Original and revised accounts for FY ${year}` : `Multiple account filings for FY ${year}`,
        explanation: revised.length
          ? `Original filing ${rows.find(r => !String(r.note ?? '').toLowerCase().includes('revised'))?.id ?? 'not identified'} and revised filing ${revised[0].id} are both retained. The revised record is used for primary financial figures.`
          : 'More than one account filing exists for this financial year.',
        filingIds: rows.map(r => r.id),
        action: 'Compare the original and revised accounts before relying on the financials.',
      })
    }
  })

  const available = [...groups.keys()].sort()
  if (available.length) {
    const starts = available.map(y => Number(y.slice(0, 4)))
    for (let start = Math.min(...starts); start < Math.max(...starts); start++) {
      const expected = `${start}-${String(start + 1).slice(-2)}`
      if (!available.includes(expected)) {
        anomalies.push({
          id: `missing-${expected}`,
          severity: 'Low',
          category: 'Missing records',
          title: `No account filing found for FY ${expected}`,
          explanation: 'There is a gap in the available account filings. This may be a dataset limitation and does not prove an MCA filing omission.',
          filingIds: [],
          action: 'Verify the missing year against official MCA records or the complete source dataset.',
        })
      }
    }
  }

  const financialYears = getFinancialYears(filings).filter(year => year.revenue != null)
  for (let i = 1; i < financialYears.length; i++) {
    const previousYear = financialYears[i - 1]
    const currentYear = financialYears[i]
    const previous = previousYear.revenue!
    const current = currentYear.revenue!
    if (previous <= 0) continue
    const change = ((current - previous) / previous) * 100
    if (Math.abs(change) >= 80) {
      const direction = change > 0 ? 'increased' : 'decreased'
      const lowBase = change >= 1000
      anomalies.push({
        id: `movement-${currentYear.financialYear}`,
        severity: 'Medium',
        category: 'Financial movement',
        title: `Revenue ${direction} ${Math.abs(change).toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%${lowBase ? ' — verify low prior-year base' : ''}`,
        explanation: lowBase
          ? `Revenue increased from ${formatINR(previous, false)} in FY ${previousYear.financialYear} to ${formatINR(current, false)} in FY ${currentYear.financialYear}. The percentage is magnified by the unusually low prior-year base; verify both source figures.`
          : `Revenue ${direction} from ${formatINR(previous, false)} in FY ${previousYear.financialYear} to ${formatINR(current, false)} in FY ${currentYear.financialYear}, after unit normalization.`,
        filingIds: [previousYear.primaryFilingId, currentYear.primaryFilingId].filter((id): id is string => id != null),
        action: 'Verify the reported figures and units against the original financial statements.',
      })
    }
  }

  const returns = filings.filter(f => f.form === 'Annual return' && f.shareholders != null)
  for (let i = 1; i < returns.length; i++) {
    const previous = returns[i - 1].shareholders!
    const current = returns[i].shareholders!
    if (previous > 0 && Math.abs((current - previous) / previous) >= 0.5) {
      anomalies.push({
        id: `shareholders-${returns[i].id}`,
        severity: 'Low',
        category: 'Shareholding',
        title: 'Significant shareholder count change',
        explanation: `Recorded shareholders changed from ${previous} to ${current} between available annual returns.`,
        filingIds: [returns[i - 1].id, returns[i].id],
        action: 'Review annual return records and share transactions for the reason.',
      })
    }
  }

  filings.filter(f => !normalizeDate(f.filed)).forEach(f => {
    anomalies.push({
      id: `invalid-date-${f.id}`,
      severity: 'Medium',
      category: 'Date quality',
      title: `Invalid or unrecognized date in ${f.id}`,
      explanation: `The original filed value "${f.filed}" could not be normalized.`,
      filingIds: [f.id],
      action: 'Verify the original filing date in the source record.',
    })
  })
  return anomalies
}
