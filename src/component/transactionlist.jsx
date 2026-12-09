import TransactionsTable from './transactiontable.jsx'

export default function TransactionList({ items, filter, setFilter, period, onFilterClick, onRow, title = 'transactions' }) {
  return <section className="card list-card"><div className="list-toolbar"><div className="tabs">{['All', 'Completed', 'Pending'].map((status) => <button className={filter === status ? 'selected' : ''} key={status} onClick={() => setFilter(status)}>{status}{status === 'All' && <span className="tab-count">{items.length}</span>}</button>)}</div><button className="button button-quiet small-button" onClick={onFilterClick}>☷ <span>Filter</span></button></div><TransactionsTable items={items} onRow={onRow}/>{items.length === 0 && <div className="empty-state">No {title} found. Try a different search.</div>}<div className="table-footer"><span>Showing <b>{items.length}</b> {title}</span><div><button disabled>← Previous</button><button onClick={onFilterClick}>Next →</button></div></div></section>
}
