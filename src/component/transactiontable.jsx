import { currency, prettyDate } from '../data/transaction.js'

export function Pill({ children }) { return <span className={`pill ${String(children).toLowerCase().replaceAll(' ', '-')}`}>{children}</span> }
export function Avatar({ initials, index = 0 }) { return <span className={`avatar avatar-${index % 5}`}>{initials}</span> }

export default function TransactionsTable({ items, onRow }) {
  return <table><thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th>STATUS</th><th>AMOUNT</th></tr></thead><tbody>{items.map((transaction, index) => <tr key={transaction.id} onClick={() => onRow?.(transaction)} className={onRow ? 'clickable-row' : ''}><td><div className="transaction-name"><Avatar initials={transaction.party.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase()} index={index}/><span><b>{transaction.name}</b><small>{transaction.party}</small></span></div></td><td><span className="category-cell"><i className={transaction.type === 'Income' ? 'income-dot' : 'expense-dot'}/>{transaction.category}</span></td><td>{prettyDate(transaction.date)}</td><td><Pill>{transaction.status}</Pill></td><td className={`amount-cell ${transaction.type === 'Income' ? 'positive' : ''}`}>{transaction.type === 'Income' ? '+' : '−'}{currency(transaction.amount)}</td></tr>)}</tbody></table>
}
