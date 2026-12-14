import { currency } from '../data/transaction.js'

const chartYear = (transactions) => transactions.reduce((latest, transaction) => {
  const year = new Date(`${transaction.date}T12:00:00`).getFullYear()
  return Number.isNaN(year) ? latest : Math.max(latest, year)
}, new Date().getFullYear())

export function CashflowChart({ transactions = [] }) {
  const year = chartYear(transactions)
  const months = Array.from({ length: 12 }, (_, index) => ({
    name: new Date(year, index, 1).toLocaleDateString('en-US', { month: 'short' }),
    income: 0,
    expenses: 0,
  }))
  transactions.forEach((transaction) => {
    const date = new Date(`${transaction.date}T12:00:00`)
    if (Number.isNaN(date.getTime()) || date.getFullYear() !== year) return
    const month = months[date.getMonth()]
    if (transaction.type === 'Income') month.income += Number(transaction.amount) || 0
    if (transaction.type === 'Expense') month.expenses += Number(transaction.amount) || 0
  })
  const maxValue = Math.max(...months.flatMap(({ income, expenses }) => [income, expenses]), 1)
  const axisValue = (fraction) => {
    const value = maxValue * fraction
    if (value >= 1_000_000) return `₦${(value / 1_000_000).toFixed(1)}m`
    if (value >= 1_000) return `₦${Math.round(value / 1_000)}k`
    return `₦${Math.round(value)}`
  }
  return <div className="bar-chart"><div className="chart-ylabels"><span>{axisValue(1)}</span><span>{axisValue(.67)}</span><span>{axisValue(.33)}</span><span>₦0</span></div><div className="chart-plot"><div className="chart-gridlines"><i/><i/><i/><i/></div><div className="bar-groups">{months.map((month, index) => <div className="bar-group" key={month.name} style={{ '--bar-index': index }} title={`${month.name} ${year} · Income ${currency(month.income)} · Expenses ${currency(month.expenses)}`}><span className="bar-income" style={{ height: `${month.income / maxValue * 100}%` }}/><span className="bar-expense" style={{ height: `${month.expenses / maxValue * 100}%` }}/></div>)}</div></div></div>
}

export function MonthLabels({ transactions = [] }) {
  const year = chartYear(transactions)
  return <div className="chart-months">{Array.from({ length: 12 }, (_, index) => new Date(year, index, 1).toLocaleDateString('en-US', { month: 'short' })).map((month) => <span key={month}>{month}</span>)}</div>
}

export function MetricCard({ title, value, change, note, icon, color }) {
  return <article className="metric-card"><div className="metric-top"><span>{title}</span><i className={`metric-icon ${color}`}>{icon}</i></div><div className="metric-value">{value}</div><div className="metric-foot"><span className="trend">↗ {change}</span><span>{note}</span></div><div className="sparkline"><svg viewBox="0 0 100 25" preserveAspectRatio="none"><path d="M0 19 C12 18 13 13 25 15 S38 7 49 12 S62 9 70 11 S86 2 100 4" /></svg></div></article>
}

export function SpendingBreakdown({ transactions = [] }) {
  const totals = transactions.filter((transaction) => transaction.type === 'Expense').reduce((categories, transaction) => {
    const label = transaction.category || 'Other'
    categories.set(label, (categories.get(label) || 0) + (Number(transaction.amount) || 0))
    return categories
  }, new Map())
  const colors = ['cat-purple', 'cat-mint', '', 'cat-gray']
  const categories = [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4)
  const total = categories.reduce((sum, [, amount]) => sum + amount, 0)
  let progress = 0
  const gradient = categories.length
    ? `conic-gradient(${categories.map(([, amount], index) => { const start = progress; progress += total ? amount / total * 100 : 0; return `${['#819a77', '#e2b58d', '#bacbb3', '#d9ded3'][index]} ${start}% ${progress}%` }).join(', ')})`
    : 'conic-gradient(#e9ede6 0% 100%)'
  return <section className="card breakdown-card"><div className="card-heading"><div><span className="eyebrow">SPENDING BREAKDOWN</span><h2>Where it goes</h2></div></div><div className="donut-wrap"><div className="donut" style={{ background: gradient }}><div><b>{currency(total)}</b><small>Total spent</small></div></div></div><div className="category-list">{categories.map(([label, amount], index) => <Category key={label} label={label} value={currency(amount)} pct={`${total ? Math.round(amount / total * 100) : 0}%`} color={colors[index]}/>)}</div>{categories.length === 0 && <p className="empty-state">Add expense transactions to see your spending breakdown.</p>}</section>
}

function Category({ label, value, pct, color = 'cat-orange' }) {
  return <div className="category-row"><span className={`category-dot ${color}`}/><span className="category-name">{label}</span><b>{value}</b><small>{pct}</small></div>
}
