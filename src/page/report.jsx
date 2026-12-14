import { currency } from '../data/transaction.js'
import { CashflowChart, MetricCard, MonthLabels } from '../component/chart.jsx'
import TransactionsTable from '../component/transactiontable.jsx'

export default function ReportsPage({ income, expenses, transactions, period, setPeriod, onExport, onRow }) {
  return <>
    <section className="report-intro"><div><span className="eyebrow">DECEMBER 2026</span><h2>Your business at a glance</h2><p>A clear picture of how your business is doing.</p></div><button className="button button-quiet" onClick={onExport}>↓ Download report</button></section>
    <section className="metric-grid report-metrics"><MetricCard title="Total income" value={currency(income)} change="8.2%" note="compared to last month" icon="↗" color="mint"/><MetricCard title="Total expenses" value={currency(expenses)} change="2.4%" note="compared to last month" icon="↙" color="peach"/><MetricCard title="Net profit" value={currency(income - expenses)} change="14.6%" note="compared to last month" icon="◈" color="lavender"/></section>
    <section className="card cashflow-card report-chart"><div className="card-heading"><div><span className="eyebrow">INCOME VS. EXPENSES</span><h2>Monthly overview</h2></div><select aria-label="Report period" value={period} onChange={(event) => setPeriod(event.target.value)}><option>This month</option><option>Last month</option><option>This quarter</option><option>This year</option></select></div><CashflowChart transactions={transactions}/><MonthLabels transactions={transactions}/></section>
    <section className="card transactions-card"><div className="card-heading transaction-heading"><div><span className="eyebrow">THE LATEST</span><h2>Recent transactions</h2></div></div><TransactionsTable items={transactions.slice(0, 7)} onRow={onRow}/></section>
  </>
}
