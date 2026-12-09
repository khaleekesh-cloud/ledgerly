import { currency } from '../data/transaction.js'

export function CashflowChart() {
  const bars = [45, 56, 42, 68, 52, 63, 47, 74, 58, 68, 49, 83, 62, 70, 56, 78, 64, 88, 57, 73, 62, 82, 69, 95]
  return <div className="bar-chart"><div className="chart-ylabels"><span>$5k</span><span>$3k</span><span>$1k</span><span>$0</span></div><div className="chart-plot"><div className="chart-gridlines"><i/><i/><i/><i/></div><div className="bar-groups">{bars.map((height, index) => <div className="bar-group" key={index} style={{ '--bar-index': index }}><span className="bar-income" style={{ height: `${height}%` }}/><span className="bar-expense" style={{ height: `${Math.max(16, height * (index % 3 === 0 ? 0.4 : 0.55))}%` }}/></div>)}</div></div></div>
}

export function MonthLabels() {
  return <div className="chart-months">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((month) => <span key={month}>{month}</span>)}</div>
}

export function MetricCard({ title, value, change, note, icon, color }) {
  return <article className="metric-card"><div className="metric-top"><span>{title}</span><i className={`metric-icon ${color}`}>{icon}</i></div><div className="metric-value">{value}</div><div className="metric-foot"><span className="trend">↗ {change}</span><span>{note}</span></div><div className="sparkline"><svg viewBox="0 0 100 25" preserveAspectRatio="none"><path d="M0 19 C12 18 13 13 25 15 S38 7 49 12 S62 9 70 11 S86 2 100 4" /></svg></div></article>
}

export function SpendingBreakdown({ expenses }) {
  return <section className="card breakdown-card"><div className="card-heading"><div><span className="eyebrow">SPENDING BREAKDOWN</span><h2>Where it goes</h2></div></div><div className="donut-wrap"><div className="donut"><div><b>{currency(expenses)}</b><small>Total spent</small></div></div></div><div className="category-list"><Category label="Workspace" value="$720" pct="55%" color="cat-purple"/><Category label="Software" value="$248" pct="25%" color="cat-mint"/><Category label="Supplies" value="$126" pct="14%"/><Category label="Other" value="$90" pct="6%" color="cat-gray"/></div></section>
}

function Category({ label, value, pct, color = 'cat-orange' }) {
  return <div className="category-row"><span className={`category-dot ${color}`}/><span className="category-name">{label}</span><b>{value}</b><small>{pct}</small></div>
}
