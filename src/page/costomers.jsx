import { Avatar, Pill } from '../component/transactiontable.jsx'
import { currency } from '../data/transaction.js'

export default function CustomersPage({ customers, query, onAdd }) {
  const visibleCustomers = customers.filter((customer) => `${customer.name} ${customer.email}`.toLowerCase().includes(query.toLowerCase()))
  return <DirectoryCard title="Your customers" subtitle="Clients who make your work possible." action="Add customer" onAction={onAdd} recordCount={customers.length}>
    {visibleCustomers.length ? <table><thead><tr><th>NAME</th><th>PROJECTS</th><th>OUTSTANDING</th><th>STATUS</th><th /></tr></thead><tbody>{visibleCustomers.map((customer, index) => <tr key={customer.name}><td><div className="person-cell"><Avatar initials={customer.initials} index={index}/><span><b>{customer.name}</b><small>{customer.email}</small></span></div></td><td>{customer.projects} projects</td><td className="amount-cell">{currency(customer.balance)}</td><td><Pill>{customer.balance ? 'Awaiting payment' : 'Active'}</Pill></td><td><button className="row-more" onClick={() => onAdd(customer)}>···</button></td></tr>)}</tbody></table> : <div className="empty-state">{customers.length ? 'No customers match your search.' : 'No customers yet. Add your first customer to get started.'}</div>}
  </DirectoryCard>
}

function DirectoryCard({ title, subtitle, action, onAction, recordCount, children }) {
  return <section className="card directory-card"><div className="section-title-row"><div><span className="eyebrow">YOUR NETWORK</span><h2>{title}</h2><p>{subtitle}</p></div><button className="button button-primary" onClick={() => onAction()}>＋ {action}</button></div>{children}<div className="table-footer"><span>Showing {recordCount} records</span><button onClick={() => onAction()}>＋ Add new</button></div></section>
}
