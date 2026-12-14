export const initialTransactions = [
  { id: 'TX-2048', name: 'Website redesign', party: 'Northstar Studio', date: '2026-12-08', category: 'Design services', type: 'Income', status: 'Completed', amount: 2450 },
  { id: 'TX-2047', name: 'Monthly software', party: 'Figma', date: '2026-12-07', category: 'Software', type: 'Expense', status: 'Completed', amount: 48 },
  { id: 'TX-2046', name: 'Brand identity', party: 'Olivia Rhye', date: '2026-12-06', category: 'Design services', type: 'Income', status: 'Pending', amount: 1800 },
  { id: 'TX-2045', name: 'Studio rent', party: 'WeWork', date: '2026-12-05', category: 'Rent', type: 'Expense', status: 'Completed', amount: 720 },
  { id: 'TX-2044', name: 'Product photography', party: 'Phoenix Baker', date: '2026-12-04', category: 'Photography', type: 'Income', status: 'Completed', amount: 960 },
  { id: 'TX-2043', name: 'Office supplies', party: 'Staples', date: '2026-12-03', category: 'Supplies', type: 'Expense', status: 'Completed', amount: 126 },
  { id: 'TX-2042', name: 'Social campaign', party: 'Lana Steiner', date: '2026-12-02', category: 'Marketing', type: 'Income', status: 'Pending', amount: 1250 },
]

export const initialInvoices = [
  { id: 'INV-1048', client: 'Northstar Studio', date: 'Dec 08, 2026', due: 'Dec 22, 2026', amount: 2450, status: 'Paid' },
  { id: 'INV-1047', client: 'Olivia Rhye', date: 'Dec 06, 2026', due: 'Dec 20, 2026', amount: 1800, status: 'Awaiting payment' },
  { id: 'INV-1046', client: 'Lana Steiner', date: 'Dec 02, 2026', due: 'Dec 16, 2026', amount: 1250, status: 'Overdue' },
  { id: 'INV-1045', client: 'Phoenix Baker', date: 'Nov 28, 2026', due: 'Dec 12, 2026', amount: 960, status: 'Paid' },
]

export const initialCustomers = [
  { name: 'Northstar Studio', email: 'hello@northstar.studio', projects: 8, balance: 0, initials: 'NS' },
  { name: 'Olivia Rhye', email: 'olivia@oliviarhye.com', projects: 4, balance: 1800, initials: 'OR' },
  { name: 'Phoenix Baker', email: 'phoenix@baker.design', projects: 6, balance: 0, initials: 'PB' },
  { name: 'Lana Steiner', email: 'lana@steiner.co', projects: 3, balance: 1250, initials: 'LS' },
]

export const initialSuppliers = [
  { name: 'WeWork', email: 'billing@wework.com', category: 'Workspace', paid: 8640, initials: 'W' },
  { name: 'Figma', email: 'support@figma.com', category: 'Software', paid: 576, initials: 'F' },
  { name: 'Staples', email: 'care@staples.com', category: 'Office supplies', paid: 842, initials: 'S' },
]

export const navGroups = [
  { label: 'WORKSPACE', items: [['Overview', '◫'], ['Transactions', '⇄'], ['Income', '↗'], ['Expenses', '↙']] },
  { label: 'MANAGE', items: [['Customers', '♙'], ['Suppliers', '♧'], ['Invoices', '▤'], ['Reports', '▥']] },
]

export const currency = (amount) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(Number(amount) || 0)
export const prettyDate = (date) => new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
