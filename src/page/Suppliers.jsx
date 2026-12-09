import { Avatar, Pill } from '../component/transactiontable.jsx'
import { currency } from '../data/transaction.js'

export default function SuppliersPage({ suppliers, query, onAdd }) {
  const visibleSuppliers = suppliers.filter((supplier) => `${supplier.name} ${supplier.email} ${supplier.category}`.toLowerCase().includes(query.toLowerCase()))
  return <section className="card directory-card"><div className="section-title-row"><div><span className="eyebrow">YOUR NETWORK</span><h2>Your suppliers</h2><p>The people and tools behind your business.</p></div><button className="button button-primary" onClick={() => onAdd()}>＋ Add supplier</button></div><table><thead><tr><th>SUPPLIER</th><th>CATEGORY</th><th>TOTAL PAID</th><th>STATUS</th><th /></tr></thead><tbody>{visibleSuppliers.map((supplier, index) => <tr key={supplier.name}><td><div className="person-cell"><Avatar initials={supplier.initials} index={index}/><span><b>{supplier.name}</b><small>{supplier.email}</small></span></div></td><td>{supplier.category}</td><td className="amount-cell">{currency(supplier.paid)}</td><td><Pill>Active</Pill></td><td><button className="row-more" onClick={() => onAdd(supplier)}>···</button></td></tr>)}</tbody></table><div className="table-footer"><span>Showing all records</span><button onClick={() => onAdd()}>＋ Add new</button></div></section>
}
