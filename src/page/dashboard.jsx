import { currency } from '../data/transaction.js'
import { CashflowChart, MetricCard, MonthLabels, SpendingBreakdown } from '../component/chart.jsx'
import TransactionsTable from '../component/transactiontable.jsx'

export default function Dashboard({ income, expenses, outstanding, transactions, period, setPeriod, setPage, onRow }) {
  return <>
    <div className="overview-toolbar"><div className="live-indicator"><i /> All accounts up to date</div><select aria-label="Select reporting period" value={period} onChange={(event) => setPeriod(event.target.value)}><option>This month</option><option>Last month</option><option>This quarter</option><option>This year</option></select></div>
    <section className="metric-grid"><MetricCard title="Total balance" value={currency(income - expenses)} icon="◈" color="lavender"/><MetricCard title="Income" value={currency(income)} icon="↗" color="mint"/><MetricCard title="Expenses" value={currency(expenses)} icon="↙" color="peach"/><MetricCard title="Outstanding" value={currency(outstanding)} icon="▤" color="blue"/></section>
    <div className="dashboard-grid"><section className="card cashflow-card"><div className="card-heading"><div><span className="eyebrow">YOUR MONEY, AT A GLANCE</span><h2>Cash flow</h2></div><button className="subtle-select" onClick={() => setPeriod(period === 'This month' ? 'This year' : 'This month')}>{period} <span>⌄</span></button></div><div className="chart-legend"><span><i className="legend-income"/> Income <b>{currency(income)}</b></span><span><i className="legend-expenses"/> Expenses <b>{currency(expenses)}</b></span></div><CashflowChart transactions={transactions}/><MonthLabels transactions={transactions}/></section><SpendingBreakdown transactions={transactions}/></div>
    <section className="card transactions-card"><div className="card-heading transaction-heading"><div><span className="eyebrow">THE LATEST</span><h2>Recent transactions</h2></div><button className="text-button" onClick={() => setPage('Transactions')}>View all <span>→</span></button></div>{transactions.length ? <TransactionsTable items={transactions.slice(0, 5)} onRow={onRow}/> : <div className="empty-state">No transactions yet. Add your first transaction to see activity here.</div>}</section>
  </>
}
