import { currency } from '../data/transaction.js'
import { Pill } from '../component/transactiontable.jsx'

export default function InvoicesPage({ invoices, query, onNew, onToggleStatus, onViewAll }) {
  const visibleInvoices = invoices.filter((invoice) => `${invoice.client} ${invoice.id} ${invoice.status}`.toLowerCase().includes(query.toLowerCase()))
  const outstanding = invoices.filter((invoice) => invoice.status !== 'Paid').reduce((sum, invoice) => sum + invoice.amount, 0)
  const paid = invoices.filter((invoice) => invoice.status === 'Paid').reduce((sum, invoice) => sum + invoice.amount, 0)
  const awaiting = invoices.filter((invoice) => invoice.status === 'Awaiting payment').length

  return <section className="card list-card"><div className="section-title-row"><div><span className="eyebrow">CLIENT BILLING</span><h2>All invoices</h2><p>Stay on top of every payment.</p></div><button className="button button-primary" onClick={onNew}>＋ New invoice</button></div><div className="invoice-summary"><div><span>Total outstanding</span><b>{currency(outstanding)}</b></div><div><span>Paid this month</span><b>{currency(paid)}</b></div><div><span>Awaiting payment</span><b>{awaiting} invoices</b></div></div>{visibleInvoices.length ? <table><thead><tr><th>INVOICE</th><th>CLIENT</th><th>ISSUED</th><th>DUE DATE</th><th>AMOUNT</th><th>STATUS</th><th /></tr></thead><tbody>{visibleInvoices.map((invoice) => <tr key={invoice.id}><td><b>{invoice.id}</b></td><td>{invoice.client}</td><td>{invoice.date}</td><td>{invoice.due}</td><td className="amount-cell">{currency(invoice.amount)}</td><td><Pill>{invoice.status}</Pill></td><td><button className="row-more" onClick={() => onToggleStatus(invoice.id)} title="Toggle paid status">···</button></td></tr>)}</tbody></table> : <div className="empty-state">{invoices.length ? 'No invoices match your search.' : 'No invoices yet. Add a customer, then create your first invoice.'}</div>}<div className="table-footer"><span>{invoices.length} invoices</span><button onClick={onViewAll}>View all →</button></div></section>
}
