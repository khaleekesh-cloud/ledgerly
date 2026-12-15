import TransactionsTable from '../component/transactiontable.jsx'
import { currency } from '../data/transaction.js'

export default function IncomePage({ items, filter, setFilter, period, onFilterClick, onRow, currencyCode = 'NGN' }) {
  const total = items.reduce((sum, item) => sum + Number(item.amount), 0)

  return <div className="income-page">
    <section className="income-summary card">
      <div><span className="eyebrow">TOTAL INCOME</span><strong>{currency(total, currencyCode)}</strong><small>Across {items.length} recorded transactions</small></div>
      <span className="income-summary-icon">↗</span>
    </section>
    <section className="card list-card">
      <div className="list-toolbar">
        <div className="tabs">{['All', 'Completed', 'Pending'].map((status) => <button className={filter === status ? 'selected' : ''} key={status} onClick={() => setFilter(status)}>{status}{status === 'All' && <span className="tab-count">{items.length}</span>}</button>)}</div>
        <button className="button button-quiet small-button" onClick={onFilterClick}>☷ <span>Filter</span></button>
      </div>
      <TransactionsTable items={items} onRow={onRow} currencyCode={currencyCode}/>
      {items.length === 0 && <div className="empty-state">No income found. Try a different search or status.</div>}
      <div className="table-footer"><span>Showing <b>{items.length}</b> income transactions</span><span className="period-note">{period}</span></div>
    </section>
  </div>
}
