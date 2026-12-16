import { useMemo, useState } from 'react'
import Modal from '../component/modal.jsx'
import { currency } from '../data/transaction.js'
import './budget.css'

const baseCategories = ['Rent', 'Software', 'Supplies', 'Travel', 'Marketing', 'Utilities', 'Other']

export default function BudgetPage({ budgets, transactions, onAdd, onDelete }) {
  const [showForm, setShowForm] = useState(false)
  const [category, setCategory] = useState('')
  const [limit, setLimit] = useState('')
  const today = new Date()
  const monthKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(today)
  const categorySpend = useMemo(() => transactions
    .filter((transaction) => transaction.type === 'Expense' && transaction.date?.startsWith(monthKey))
    .reduce((totals, transaction) => {
      const name = transaction.category || 'Other'
      totals.set(name, (totals.get(name) || 0) + Number(transaction.amount || 0))
      return totals
    }, new Map()), [transactions, monthKey])
  const availableCategories = useMemo(() => [...new Set([
    ...baseCategories,
    ...transactions.filter((transaction) => transaction.type === 'Expense').map((transaction) => transaction.category).filter(Boolean),
  ])].filter((name) => !budgets.some((budget) => budget.category === name)), [budgets, transactions])
  const totalLimit = budgets.reduce((sum, budget) => sum + Number(budget.limit || 0), 0)
  const totalSpent = budgets.reduce((sum, budget) => sum + (categorySpend.get(budget.category) || 0), 0)
  const remaining = totalLimit - totalSpent

  const submitBudget = (event) => {
    event.preventDefault()
    if (!category || !Number(limit)) return
    onAdd({ category, limit: Number(limit), period: 'Monthly' })
    setShowForm(false)
    setCategory('')
    setLimit('')
  }

  return <section className="budget-page">
    <div className="budget-intro">
      <div><span className="eyebrow">MONTHLY PLANNING · {monthLabel.toUpperCase()}</span><h2>Give every naira a direction.</h2><p>Set spending limits by category and compare them with this month’s recorded expenses.</p></div>
      <button className="button button-primary" onClick={() => setShowForm(true)} disabled={!availableCategories.length}>＋ Set a budget</button>
    </div>

    <section className="budget-summary" aria-label="Budget summary">
      <article><span>Monthly budget</span><b>{currency(totalLimit)}</b><small>Across {budgets.length} {budgets.length === 1 ? 'category' : 'categories'}</small></article>
      <article><span>Spent this month</span><b>{currency(totalSpent)}</b><small>From expense transactions in budgeted categories</small></article>
      <article className={remaining < 0 ? 'budget-summary-over' : ''}><span>{remaining < 0 ? 'Over budget' : 'Left to spend'}</span><b>{currency(Math.abs(remaining))}</b><small>{remaining < 0 ? 'Across your budgeted categories' : 'Based on your monthly limits'}</small></article>
    </section>

    <section className="budget-list card">
      <div className="card-heading"><div><span className="eyebrow">CATEGORY LIMITS</span><h2>Your budgets</h2></div><span className="budget-period-label">Monthly</span></div>
      {budgets.length ? <div className="budget-grid">{budgets.map((budget) => {
        const spent = categorySpend.get(budget.category) || 0
        const percentage = budget.limit > 0 ? spent / budget.limit * 100 : 0
        const over = spent > budget.limit
        return <article className={`budget-card ${over ? 'is-over' : ''}`} key={budget.id}>
          <div className="budget-card-top"><span className="budget-category-icon">◉</span><button className="budget-remove" title={`Remove ${budget.category} budget`} aria-label={`Remove ${budget.category} budget`} onClick={() => onDelete(budget.id)}>×</button></div>
          <h3>{budget.category}</h3>
          <p className="budget-spend">{currency(spent)} <span>spent</span></p>
          <div className="budget-progress-track" role="progressbar" aria-label={`${budget.category} budget used`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.min(Math.round(percentage), 100)}><span style={{ width: `${Math.min(percentage, 100)}%` }}/></div>
          <div className="budget-card-footer"><span>{over ? `${currency(spent - budget.limit)} over` : `${currency(budget.limit - spent)} left`}</span><b>of {currency(budget.limit)}</b></div>
        </article>
      })}</div> : <div className="budget-empty"><span>◉</span><h3>No budgets yet</h3><p>Create a category limit to see how your monthly spending compares. Your expense transactions will update each budget automatically.</p><button className="button button-primary" onClick={() => setShowForm(true)}>＋ Set your first budget</button></div>}
      <p className="budget-footnote">Only expense transactions dated this month count toward these limits.</p>
    </section>

    {showForm && <Modal title="Set a monthly budget" onClose={() => setShowForm(false)}><form className="modal-form budget-form" onSubmit={submitBudget}>
      <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)} required><option value="" disabled>Choose a category</option>{availableCategories.map((name) => <option key={name} value={name}>{name}</option>)}</select></label>
      <label>Monthly limit<input type="number" min="1" step="1" value={limit} onChange={(event) => setLimit(event.target.value)} placeholder="e.g. 50000" required/></label>
      <p className="budget-form-note">Ledgerly will compare this limit with expense transactions in this category for the current month.</p>
      <div className="modal-actions"><button type="button" className="button button-quiet" onClick={() => setShowForm(false)}>Cancel</button><button className="button button-primary" type="submit">Save budget</button></div>
    </form></Modal>}
  </section>
}
