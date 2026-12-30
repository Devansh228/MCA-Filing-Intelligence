import { useMemo, useState } from 'react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import {
  AlertTriangle, ArrowDownToLine, ArrowUpRight, BadgeIndianRupee, Building2,
  ChevronLeft, ChevronRight, CircleDollarSign, FileText, Landmark, Search,
  ShieldCheck, TrendingUp, UserRound, Users, WalletCards, X,
} from 'lucide-react'
import source from './data/filings.json'
import type { Anomaly, Dataset, Filing } from './types/filing'
import { deduplicateFilings, filingFingerprint, formatDate, formatINR, getFinancialYears, normalizeDate } from './utils/financialUtils'
import { detectAnomalies } from './utils/anomalyDetection'
import { buildCompanyStory } from './utils/companyStory'

const data = source as Dataset

const navItems = [
  ['Overview', 'overview'], ['Financials', 'financials'], ['Timeline', 'timeline'],
  ['Risk Analysis', 'risk'], ['Filing Records', 'records'],
] as const

function MetricCard({ label, value, detail, icon: Icon, accent = false }: {
  label: string
  value: string
  detail: string
  icon: typeof TrendingUp
  accent?: boolean
}) {
  return (
    <article className={`metric-card ${accent ? 'metric-card-accent' : ''}`}>
      <div className="metric-top"><span>{label}</span><div className="metric-icon"><Icon size={17} /></div></div>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  )
}

function SectionTitle({ eyebrow, title, detail }: { eyebrow: string; title: string; detail?: string }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {detail && <p>{detail}</p>}
    </div>
  )
}

function App() {
  const [activeNav, setActiveNav] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const [metricMode, setMetricMode] = useState<'Revenue' | 'Profit' | 'Margin'>('Revenue')
  const [timelineCategory, setTimelineCategory] = useState('All')
  const [recordSearch, setRecordSearch] = useState('')
  const [recordType, setRecordType] = useState('All')
  const [recordYear, setRecordYear] = useState('All')
  const [sortDescending, setSortDescending] = useState(true)
  const [page, setPage] = useState(1)
  const [selectedFiling, setSelectedFiling] = useState<Filing | null>(null)

  const years = useMemo(() => getFinancialYears(data.filings), [])
  const anomalies = useMemo(() => detectAnomalies(data.filings), [])
  const latest = years[years.length - 1]
  const allDirectors = new Set(data.filings.flatMap(f => f.directors ?? []))
  data.filings.filter(f => f.name && ['Director joined', 'Director left'].includes(f.form)).forEach(f => allDirectors.add(f.name!))
  const shareholders = data.filings.filter(f => f.form === 'Annual return' && f.shareholders != null).map(f => f.shareholders!)
  const maxShareholders = shareholders.length ? Math.max(...shareholders) : 0
  const incorporation = data.filings.find(f => f.form === 'Incorporation')
  const dates = data.filings.map(f => normalizeDate(f.filed)).filter((d): d is Date => !!d)
  const dateRange = dates.length
    ? `${formatDate(new Intl.DateTimeFormat('en-CA').format(new Date(Math.min(...dates.map(d => d.getTime())))))} – ${formatDate(new Intl.DateTimeFormat('en-CA').format(new Date(Math.max(...dates.map(d => d.getTime())))))}`
    : 'Date range unavailable'

  const story = buildCompanyStory(data.company, data.filings, years, anomalies.length)
  const recordTypes = ['All', ...Array.from(new Set(data.filings.map(f => f.form)))]
  const recordYears = ['All', ...Array.from(new Set(data.filings.map(f => f.financial_year).filter((y): y is string => !!y))).sort()]

  const filteredRecords = useMemo(() => {
    const query = recordSearch.toLowerCase().trim()
    return data.filings.filter(f => {
      const searchable = [f.id, f.form, f.name, f.lender, ...(f.directors ?? [])].join(' ').toLowerCase()
      return (!query || searchable.includes(query))
        && (recordType === 'All' || f.form === recordType)
        && (recordYear === 'All' || f.financial_year === recordYear)
    }).sort((a, b) => {
      const av = normalizeDate(a.filed)?.getTime() ?? 0
      const bv = normalizeDate(b.filed)?.getTime() ?? 0
      return sortDescending ? bv - av : av - bv
    })
  }, [recordSearch, recordType, recordYear, sortDescending])
  const pageSize = 8
  const pageCount = Math.max(1, Math.ceil(filteredRecords.length / pageSize))
  const visibleRecords = filteredRecords.slice((page - 1) * pageSize, page * pageSize)

  const timelineEvents = useMemo(() => {
    const sourceCounts = new Map<string, number>()
    data.filings.forEach(filing => {
      const fingerprint = filingFingerprint(filing)
      sourceCounts.set(fingerprint, (sourceCounts.get(fingerprint) ?? 0) + 1)
    })
    return deduplicateFilings(data.filings).map(filing => {
      let category = 'Other'
      if (filing.form === 'Accounts') category = 'Financial'
      if (filing.form === 'Annual return') category = 'Shareholding'
      if (filing.form.includes('Director')) category = 'Directors'
      if (filing.form.includes('Loan')) category = 'Loans'
      if (filing.form === 'Share allotment') category = 'Shareholding'
      if (filing.form === 'Incorporation') category = 'Incorporation'
      return { filing, category, sourceCount: sourceCounts.get(filingFingerprint(filing)) ?? 1 }
    }).filter(e => timelineCategory === 'All' || e.category === timelineCategory)
      .sort((a, b) => (normalizeDate(a.filing.filed)?.getTime() ?? 0) - (normalizeDate(b.filing.filed)?.getTime() ?? 0))
  }, [timelineCategory])

  const scrollTo = (id: string) => {
    setActiveNav(id)
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'tarangini-packaging-filings.json'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const chartData = years.map(y => ({
    year: y.financialYear,
    revenue: y.revenue ? y.revenue / 100_000 : null,
    profit: y.profit ? y.profit / 100_000 : null,
    margin: y.margin,
  }))

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand" onClick={() => scrollTo('overview')}>
          <div className="brand-mark"><Building2 size={20} /></div>
          <div><strong>MCA Filing Intelligence</strong><span>Corporate analytics</span></div>
        </div>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {navItems.map(([label, id]) => (
            <button key={id} className={activeNav === id ? 'active' : ''} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </nav>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(v => !v)}>Menu</button>
        <button className="download-button" onClick={downloadJson}><ArrowDownToLine size={16} /> Download JSON</button>
      </header>

      <main>
        <section id="overview" className="section company-header">
          <div className="company-identity">
            <div className="company-logo">TP</div>
            <div>
              <div className="status-line"><span className="status-dot" /> Record available <span className="muted-divider">/</span> {data.filings.length} filings</div>
              <h1>{data.company}</h1>
              <p>Record period: {dateRange}</p>
            </div>
          </div>
          <div className="header-facts">
            <div><span>Incorporated</span><strong>{incorporation ? formatDate(incorporation.filed) : 'Not available'}</strong></div>
            <div><span>Original capital</span><strong>{formatINR(incorporation?.capital_inr)}</strong></div>
            <div><span>Financial years</span><strong>{years.length}</strong></div>
          </div>
        </section>

        <section className="section metric-grid">
          <MetricCard label="Latest revenue" value={formatINR(latest?.revenue)} detail={`${latest?.financialYear ?? 'Latest year'} · normalized to INR`} icon={CircleDollarSign} accent />
          <MetricCard label="Latest profit" value={formatINR(latest?.profit)} detail={latest?.profit != null && latest.profit < 0 ? 'Loss reported' : 'Profit reported'} icon={BadgeIndianRupee} />
          <MetricCard label="Profit margin" value={latest?.margin != null ? `${latest.margin.toFixed(1)}%` : 'Not available'} detail="Latest available year" icon={TrendingUp} />
          <MetricCard label="Revenue growth" value={latest?.growth != null ? `${latest.growth >= 0 ? '+' : ''}${latest.growth.toFixed(1)}%` : 'Not available'} detail="Compared with prior year" icon={ArrowUpRight} />
          <MetricCard label="Review points" value={String(anomalies.length)} detail="Data-derived observations" icon={AlertTriangle} />
        </section>

        <section className="section overview-grid">
          <article className="card story-card">
            <SectionTitle eyebrow="Executive brief" title="Company Story" />
            <div className="story-content">
              {story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </article>
          <aside className="card snapshot-card">
            <SectionTitle eyebrow="Record snapshot" title="Available profile" />
            <div className="snapshot-list">
              <div><Building2 size={18} /><span>Recorded filings</span><strong>{data.filings.length}</strong></div>
              <div><WalletCards size={18} /><span>Account years</span><strong>{years.length}</strong></div>
              <div><UserRound size={18} /><span>Recorded directors</span><strong>{allDirectors.size}</strong></div>
              <div><Users size={18} /><span>Latest shareholder count</span><strong>{maxShareholders || 'Not available'}</strong></div>
            </div>
            <div className="disclaimer"><ShieldCheck size={15} /> Fictional sample data. Figures and findings are for demonstration only.</div>
          </aside>
        </section>

        <section id="financials" className="section">
          <SectionTitle eyebrow="Financial analytics" title="Performance overview" detail="Values normalized to INR · revised filings used as primary figures" />
          <div className="chart-toolbar">
            {(['Revenue', 'Profit', 'Margin'] as const).map(mode => (
              <button key={mode} className={metricMode === mode ? 'active' : ''} onClick={() => setMetricMode(mode)}>{mode}</button>
            ))}
          </div>
          <div className="card chart-card">
            <div className="chart-card-head">
              <div><span>{metricMode === 'Margin' ? 'Profit margin' : `${metricMode} trend`}</span><strong>{metricMode === 'Margin' ? 'Percentage of revenue' : '₹ lakh'}</strong></div>
              {years.some(year => year.revised) && (() => {
                const revisedYear = years.find(year => year.revised)!
                return <span className="revised-badge">FY {revisedYear.financialYear}: {revisedYear.primaryFilingId} revised applied · original retained</span>
              })()}
            </div>
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                {metricMode === 'Profit' ? (
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f4" />
                    <XAxis dataKey="year" tick={{ fill: '#7b8798', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#7b8798', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value) => [`₹${Number(value).toFixed(2)} lakh`, 'Profit']} />
                    <Bar dataKey="profit" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => <Cell key={index} fill={(entry.profit ?? 0) >= 0 ? '#2f6fed' : '#d95c63'} />)}
                    </Bar>
                  </BarChart>
                ) : metricMode === 'Margin' ? (
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs><linearGradient id="marginFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2f6fed" stopOpacity={0.18}/><stop offset="95%" stopColor="#2f6fed" stopOpacity={0}/></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f4" />
                    <XAxis dataKey="year" tick={{ fill: '#7b8798', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#7b8798', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Margin']} />
                    <Area type="monotone" dataKey="margin" stroke="#2f6fed" strokeWidth={2.5} fill="url(#marginFill)" />
                  </AreaChart>
                ) : (
                  <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f4" />
                    <XAxis dataKey="year" tick={{ fill: '#7b8798', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#7b8798', fontSize: 12 }} axisLine={false} tickLine={false} />
                    <Tooltip formatter={(value) => [`₹${Number(value).toFixed(2)} lakh`, 'Revenue']} />
                    <Line type="monotone" dataKey="revenue" stroke="#2f6fed" strokeWidth={2.5} dot={{ r: 4, fill: '#fff', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section id="timeline" className="section">
          <SectionTitle eyebrow="Corporate history" title="Filing timeline" detail="Chronological view of filing events; equivalent duplicate rows are consolidated" />
          <div className="filter-row">
            {['All', 'Financial', 'Directors', 'Shareholding', 'Loans', 'Incorporation'].map(category => (
              <button key={category} className={timelineCategory === category ? 'active' : ''} onClick={() => setTimelineCategory(category)}>{category}</button>
            ))}
          </div>
          <div className="timeline card">
            {timelineEvents.map(({ filing, category, sourceCount }) => (
              <article className="timeline-item" key={filingFingerprint(filing)}>
                <div className={`timeline-icon ${category.toLowerCase()}`}>
                  {category === 'Financial' ? <BadgeIndianRupee size={17} /> : category === 'Loans' ? <Landmark size={17} /> : category === 'Directors' ? <UserRound size={17} /> : <FileText size={17} />}
                </div>
                <div className="timeline-date">{formatDate(filing.filed)}</div>
                <div className="timeline-copy">
                  <div><strong>{filing.form}</strong><span>{filing.id}</span>{sourceCount > 1 && <span>{sourceCount} source records</span>}</div>
                  <p>{filing.form === 'Accounts'
                    ? `${filing.financial_year} · Revenue ${filing.revenue?.toLocaleString('en-IN') ?? 'Not available'} ${filing.unit ?? 'unit unknown'}${filing.note ? ` · ${filing.note}` : ''}`
                    : filing.name ? `${filing.name}` : filing.lender ? `${filing.lender} · ${formatINR(filing.amount_inr)}`
                    : filing.shareholders != null ? `${filing.shareholders} shareholders` : filing.directors ? filing.directors.join(', ') : filing.shares ? `${filing.shares.toLocaleString('en-IN')} shares · ${formatINR(filing.raised_inr)}` : 'Corporate filing record'}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="risk" className="section">
          <SectionTitle eyebrow="Filing Intelligence" title="Potential Red Flags" detail="Rule-based observations from the available records · not a legal or financial audit" />
          <div className="risk-grid">
            {anomalies.map((anomaly: Anomaly) => (
              <article className="card anomaly-card" key={anomaly.id}>
                <div className="anomaly-top">
                  <span className={`severity ${anomaly.severity.toLowerCase()}`}>{anomaly.severity}</span>
                  <span className="anomaly-category">{anomaly.category}</span>
                </div>
                <h3>{anomaly.title}</h3>
                <p>{anomaly.explanation}</p>
                {anomaly.filingIds.length > 0 && <div className="id-chips">{anomaly.filingIds.map(id => <span key={id}>{id}</span>)}</div>}
                <div className="verification"><strong>Suggested verification</strong><span>{anomaly.action}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section id="records" className="section">
          <SectionTitle eyebrow="Source records" title="Filing Records" detail={`${filteredRecords.length} of ${data.filings.length} records shown`} />
          <div className="card table-card">
            <div className="table-tools">
              <label className="search-box"><Search size={16} /><input value={recordSearch} onChange={e => { setRecordSearch(e.target.value); setPage(1) }} placeholder="Search ID, type, director or lender" /></label>
              <select value={recordType} onChange={e => { setRecordType(e.target.value); setPage(1) }}>
                {recordTypes.map(type => <option key={type}>{type}</option>)}
              </select>
              <select value={recordYear} onChange={e => { setRecordYear(e.target.value); setPage(1) }}>
                {recordYears.map(year => <option key={year}>{year === 'All' ? 'All financial years' : year}</option>)}
              </select>
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>Filing ID</th><th>Filing type</th><th><button onClick={() => setSortDescending(v => !v)}>Filing date {sortDescending ? '↓' : '↑'}</button></th><th>Financial year</th><th>Important details</th><th>Status</th></tr></thead>
                <tbody>
                  {visibleRecords.map(filing => (
                    <tr key={`${filing.id}-${filing.filed}`} onClick={() => setSelectedFiling(filing)}>
                      <td><strong>{filing.id}</strong></td>
                      <td>{filing.form}</td>
                      <td>{formatDate(filing.filed)}</td>
                      <td>{filing.financial_year ?? '—'}</td>
                      <td>{filing.revenue != null ? `${filing.revenue.toLocaleString('en-IN')} ${filing.unit ?? 'unit unknown'}` : filing.shareholders != null ? `${filing.shareholders} shareholders` : filing.name ? filing.name : filing.lender ? filing.lender : filing.directors ? filing.directors.join(', ') : '—'}</td>
                      <td>{anomalies.some(a => a.filingIds.includes(filing.id)) ? <span className="table-status review">Review</span> : <span className="table-status">Available</span>}</td>
                    </tr>
                  ))}
                  {visibleRecords.length === 0 && <tr><td colSpan={6} className="empty-state">No filings match the selected filters.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="pagination">
              <span>Page {page} of {pageCount}</span>
              <div>
                <button disabled={page === 1} onClick={() => setPage(p => p - 1)}><ChevronLeft size={16} /></button>
                <button disabled={page === pageCount} onClick={() => setPage(p => p + 1)}><ChevronRight size={16} /></button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {selectedFiling && (
        <div className="modal-backdrop" onMouseDown={() => setSelectedFiling(null)}>
          <div className="modal" onMouseDown={e => e.stopPropagation()}>
            <div className="modal-head"><div><span>Filing detail</span><h2>{selectedFiling.id}</h2></div><button onClick={() => setSelectedFiling(null)}><X size={18} /></button></div>
            <div className="modal-grid">
              {Object.entries(selectedFiling).map(([key, value]) => (
                <div key={key}><span>{key.replaceAll('_', ' ')}</span><strong>{Array.isArray(value) ? value.join(', ') : value == null ? 'null' : typeof value === 'object' ? JSON.stringify(value) : String(value)}</strong></div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
