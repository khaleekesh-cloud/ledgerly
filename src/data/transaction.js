export const navGroups = [
  { label: 'WORKSPACE', items: [['Overview', '◫'], ['Transactions', '⇄'], ['Income', '↗'], ['Expenses', '↙']] },
  { label: 'MANAGE', items: [['Customers', '♙'], ['Suppliers', '♧'], ['Invoices', '▤'], ['Budget', '◉'], ['Reports', '▥']] },
]

export const currency = (amount) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(Number(amount) || 0)
export const prettyDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
