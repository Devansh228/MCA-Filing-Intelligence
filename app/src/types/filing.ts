export type Filing = {
  id: string
  form: string
  filed: string
  financial_year: string | null
  unit?: string
  revenue?: number | null
  profit?: number | null
  shareholders?: number | null
  directors?: string[]
  name?: string
  lender?: string
  amount_inr?: number | null
  capital_inr?: number | null
  shares?: number | null
  raised_inr?: number | null
  note?: string
  [key: string]: unknown
}

export type Dataset = {
  note: string
  company: string
  filings: Filing[]
}

export type FinancialYear = {
  financialYear: string
  revenue: number | null
  profit: number | null
  margin: number | null
  growth: number | null
  sourceIds: string[]
  primaryFilingId: string | null
  revised: boolean
  unit?: string
}

export type Anomaly = {
  id: string
  severity: 'High' | 'Medium' | 'Low'
  category: string
  title: string
  explanation: string
  filingIds: string[]
  action: string
}
