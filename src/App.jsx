import { useEffect, useMemo, useState } from 'react'
import './App.css'
import './theme.css'
import Sidebar from './component/sidebar.jsx'
import Header from './component/header.jsx'
import Footer from './component/footer.jsx'
import AdditionalTransactionModal from './component/additionaltransctionmodel.jsx'
import Dashboard from './page/dashboard.jsx'
import TransactionsPage from './page/transaction.jsx'
import IncomePage from './page/income.jsx'
import ExpensesPage from './page/expenses.jsx'
import CustomersPage from './page/costomers.jsx'
import SuppliersPage from './page/Suppliers.jsx'
import InvoicesPage from './page/invoices.jsx'
import ReportsPage from './page/report.jsx'
import BudgetPage from './page/budget.jsx'
import SettingsPage from './page/setting.jsx'
import FrontPage from './page/frontpage.jsx'
import LoginPage from './page/loginpage.jsx'
import SignupPage from './page/signup.jsx'
import { firebaseConfigured, restoreFirebaseSession, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, signOut } from './firebase.js'

const descriptions = {
  Overview: 'Here’s what’s happening with your business today.',
  Transactions: 'Keep track of the money moving through your business.',
  Income: 'Keep track of the money moving through your business.',
  Expenses: 'Keep track of the money moving through your business.',
  Customers: 'Manage relationships and keep your clients close.',
  Suppliers: 'Keep your vendors and business expenses organized.',
  Invoices: 'Create, send, and track your client invoices.',
  Budget: 'Set monthly spending limits and see what is left.',
  Reports: 'Understand your numbers and plan what’s next.',
  Settings: 'Make Ledgerly work the way you do.',
}

const emptyAccountData = { transactions: [], invoices: [], customers: [], suppliers: [], budgets: [], savingsGoals: [] }
const accountStorageKey = (userId) => `ledgerly-account-${userId}`
const themeStorageKey = (userId) => `ledgerly-theme-${userId}`
const todayInputDate = () => {
  const today = new Date()
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset())
  return today.toISOString().slice(0, 10)
}

export default function App() {
  const [publicScreen, setPublicScreen] = useState('home')
  const [currentUser, setCurrentUser] = useState(null)
  const [theme, setTheme] = useState('light')
  const [themeLoadedUserId, setThemeLoadedUserId] = useState(null)
  const [page, setPage] = useState('Overview')
  const [transactions, setTransactions] = useState([])
  const [invoices, setInvoices] = useState([])
  const [customers, setCustomers] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [budgets, setBudgets] = useState([])
  const [savingsGoals, setSavingsGoals] = useState([])
  const [loadedAccountId, setLoadedAccountId] = useState(null)
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState('This month')
  const [modal, setModal] = useState(null)
  const [notice, setNotice] = useState('')
  const [filter, setFilter] = useState('All')
  const [form, setForm] = useState(() => ({ name: '', party: '', amount: '', type: 'Income', category: 'Services', date: todayInputDate() }))

  useEffect(() => {
    if (!firebaseConfigured) return undefined
    let active = true
    restoreFirebaseSession().then((session) => {
      if (active && session) {
        setCurrentUser(session)
        setPublicScreen((current) => current === 'home' || current === 'login' || current === 'signup' ? 'app' : current)
      }
    })
    return () => { active = false }
  }, [])

  useEffect(() => {
    const userId = currentUser?.localId
    if (!userId) {
      setTheme('light')
      setThemeLoadedUserId(null)
      return
    }

    let savedTheme = 'light'
    try {
      savedTheme = localStorage.getItem(themeStorageKey(userId)) === 'dark' ? 'dark' : 'light'
    } catch { /* Use light mode if browser storage is unavailable. */ }
    setTheme(savedTheme)
    setThemeLoadedUserId(userId)
  }, [currentUser?.localId])

  useEffect(() => {
    const userId = currentUser?.localId
    if (!userId || themeLoadedUserId !== userId) return
    try {
      localStorage.setItem(themeStorageKey(userId), theme)
    } catch { /* Keep the workspace usable if browser storage is unavailable. */ }
  }, [currentUser?.localId, themeLoadedUserId, theme])

  useEffect(() => {
    const userId = currentUser?.localId
    if (!userId) {
      setTransactions([])
      setInvoices([])
      setCustomers([])
      setSuppliers([])
      setBudgets([])
      setSavingsGoals([])
      setLoadedAccountId(null)
      return
    }

    let accountData = emptyAccountData
    try {
      const saved = JSON.parse(localStorage.getItem(accountStorageKey(userId)) || 'null')
      if (saved && typeof saved === 'object') {
        accountData = {
          transactions: Array.isArray(saved.transactions) ? saved.transactions : [],
          invoices: Array.isArray(saved.invoices) ? saved.invoices : [],
          customers: Array.isArray(saved.customers) ? saved.customers : [],
          suppliers: Array.isArray(saved.suppliers) ? saved.suppliers : [],
          budgets: Array.isArray(saved.budgets) ? saved.budgets : [],
          savingsGoals: Array.isArray(saved.savingsGoals) ? saved.savingsGoals : [],
        }
      }
    } catch { accountData = emptyAccountData }

    setTransactions(accountData.transactions)
    setInvoices(accountData.invoices)
    setCustomers(accountData.customers)
    setSuppliers(accountData.suppliers)
    setBudgets(accountData.budgets)
    setSavingsGoals(accountData.savingsGoals)
    setLoadedAccountId(userId)
  }, [currentUser?.localId])

  useEffect(() => {
    const userId = currentUser?.localId
    if (!userId || loadedAccountId !== userId) return
    try {
      localStorage.setItem(accountStorageKey(userId), JSON.stringify({ transactions, invoices, customers, suppliers, budgets, savingsGoals }))
    } catch { /* Keep the workspace usable if browser storage is unavailable. */ }
  }, [currentUser?.localId, loadedAccountId, transactions, invoices, customers, suppliers, budgets, savingsGoals])

  const income = transactions.filter((transaction) => transaction.type === 'Income').reduce((sum, transaction) => sum + Number(transaction.amount), 0)
  const expenses = transactions.filter((transaction) => transaction.type === 'Expense').reduce((sum, transaction) => sum + Number(transaction.amount), 0)
  const outstanding = invoices.filter((invoice) => invoice.status !== 'Paid').reduce((sum, invoice) => sum + invoice.amount, 0)
  const filteredTransactions = useMemo(() => transactions
    .filter((transaction) => page === 'Income' ? transaction.type === 'Income' : page === 'Expenses' ? transaction.type === 'Expense' : true)
    .filter((transaction) => filter === 'All' || transaction.status === filter)
    .filter((transaction) => `${transaction.name} ${transaction.party} ${transaction.category} ${transaction.id}`.toLowerCase().includes(query.toLowerCase())), [transactions, page, filter, query])

  const toast = (message) => { setNotice(message); window.setTimeout(() => setNotice(''), 2600) }
  const navigate = (nextPage) => { setPage(nextPage); setQuery(''); setFilter('All') }
  const saveTransactions = (nextTransactions) => {
    setTransactions(nextTransactions)
  }
  const openTransaction = () => {
    setForm((current) => ({ ...current, type: page === 'Expenses' ? 'Expense' : 'Income' }))
    setModal('transaction')
  }
  const addTransaction = (event) => {
    event.preventDefault()
    const transaction = { id: `TX-${String(transactions.length + 1).padStart(4, '0')}`, name: form.name, party: form.party, category: form.category, date: form.date, type: form.type, status: 'Completed', amount: Number(form.amount) }
    saveTransactions([transaction, ...transactions])
    setModal(null)
    setForm({ name: '', party: '', amount: '', type: page === 'Expenses' ? 'Expense' : 'Income', category: 'Services', date: todayInputDate() })
    toast('Transaction added successfully')
  }
  const exportReport = () => {
    const rows = [['Date', 'Description', 'Name', 'Category', 'Type', 'Status', 'Amount'], ...transactions.map((transaction) => [transaction.date, transaction.name, transaction.party, transaction.category, transaction.type, transaction.status, transaction.amount])]
    const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = 'ledgerly-report.csv'
    link.click()
    URL.revokeObjectURL(link.href)
    toast('Your report is ready to download')
  }
  const createInvoice = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
    setInvoices([{ id: `INV-${String(invoices.length + 1).padStart(4, '0')}`, client: data.get('client'), description: data.get('description'), date, due: data.get('due'), amount: Number(data.get('amount')), status: 'Awaiting payment' }, ...invoices])
    setModal(null)
    toast('Invoice created')
  }
  const createContact = (event, type) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name'))
    const contact = { name, email: data.get('email'), initials: name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('').toUpperCase() }
    if (type === 'customer') setCustomers([{ ...contact, projects: 0, balance: 0 }, ...customers])
    else setSuppliers([{ ...contact, category: data.get('category') || 'Other', paid: 0 }, ...suppliers])
    setModal(null)
    toast(`${type === 'customer' ? 'Customer' : 'Supplier'} added`)
  }
  const addBudget = (budget) => {
    setBudgets((current) => [{ ...budget, id: `BUD-${Date.now()}` }, ...current])
    toast(`${budget.category} budget added`)
  }
  const removeBudget = (id) => setBudgets((current) => current.filter((budget) => budget.id !== id))
  const addSavingsGoal = (goal) => {
    setSavingsGoals((current) => [{ ...goal, id: `SAV-${Date.now()}` }, ...current])
    toast(`${goal.name} savings goal created`)
  }
  const addSavingsContribution = (id, amount) => {
    setSavingsGoals((current) => current.map((goal) => goal.id === id ? { ...goal, saved: Number(goal.saved || 0) + amount } : goal))
    toast('Savings updated')
  }
  const removeSavingsGoal = (id) => setSavingsGoals((current) => current.filter((goal) => goal.id !== id))

  const login = async (event) => {
    const data = new FormData(event.currentTarget)
    const session = await signInWithEmailAndPassword(String(data.get('email')).trim(), String(data.get('password')), Boolean(data.get('remember')))
    setCurrentUser(session)
    setPublicScreen('app')
    toast(`Welcome, ${session.displayName || session.email}`)
  }
  const signUp = async ({ name, email, password }) => {
    const session = await createUserWithEmailAndPassword({ name: name.trim(), email: email.trim(), password })
    setCurrentUser(session)
    setPublicScreen('app')
    toast(`Welcome to Ledgerly, ${session.displayName || name}`)
  }
  const resetPassword = async (email) => {
    if (!email) throw Object.assign(new Error('Enter your email address first.'), { code: 'auth/invalid-email' })
    await sendPasswordResetEmail(email.trim())
  }
  const logout = () => {
    signOut()
    setCurrentUser(null)
    setPublicScreen('home')
    navigate('Overview')
    toast('You’re signed out')
  }

  const userName = currentUser?.displayName?.trim() || currentUser?.email?.split('@')[0] || 'there'
  const pageTitle = page === 'Overview' ? `Good morning, ${userName.split(/\s+/)[0]}` : page
  if (publicScreen === 'home') return <FrontPage onGetStarted={() => setPublicScreen('signup')} onLogin={() => setPublicScreen('login')} onToast={toast}/>
  if (publicScreen === 'login') return <LoginPage onBack={() => setPublicScreen('home')} onSubmit={login} onResetPassword={resetPassword} onSignUp={() => setPublicScreen('signup')}/>
  if (publicScreen === 'signup') return <SignupPage onBack={() => setPublicScreen('home')} onLogin={() => setPublicScreen('login')} onCreateAccount={signUp}/>

  return <div className={`app-shell${theme === 'dark' ? ' theme-dark' : ''}`}>
    <Sidebar page={page} setPage={navigate} onToast={toast} user={currentUser} invoiceCount={invoices.length} onLogout={logout}/>
    <main className="main-area">
      <Header page={page} query={query} setQuery={setQuery} title={pageTitle} subtitle={descriptions[page]} onExport={exportReport} onNewTransaction={openTransaction} onToast={toast}/>
      <div className="page-content">
        {page === 'Overview' && <Dashboard income={income} expenses={expenses} outstanding={outstanding} transactions={transactions} period={period} setPeriod={setPeriod} setPage={navigate} onRow={(transaction) => setModal({ transaction })}/>}
        {page === 'Transactions' && <TransactionsPage items={filteredTransactions} filter={filter} setFilter={setFilter} onFilterClick={() => toast(`Showing transactions for ${period}`)} onRow={(transaction) => setModal({ transaction })}/>}
        {page === 'Income' && <IncomePage items={filteredTransactions} filter={filter} setFilter={setFilter} period={period} onFilterClick={() => toast(`Showing income for ${period}`)} onRow={(transaction) => setModal({ transaction })}/>}
        {page === 'Expenses' && <ExpensesPage items={filteredTransactions} filter={filter} setFilter={setFilter} onFilterClick={() => toast(`Showing expenses for ${period}`)} onRow={(transaction) => setModal({ transaction })}/>}
        {page === 'Customers' && <CustomersPage customers={customers} query={query} onAdd={() => setModal('customer')}/>}
        {page === 'Suppliers' && <SuppliersPage suppliers={suppliers} query={query} onAdd={() => setModal('supplier')}/>}
        {page === 'Invoices' && <InvoicesPage invoices={invoices} customers={customers} query={query} onNew={() => setModal('invoice')} onToggleStatus={(id) => setInvoices((current) => current.map((invoice) => invoice.id === id ? { ...invoice, status: invoice.status === 'Paid' ? 'Awaiting payment' : 'Paid' } : invoice))} onViewAll={() => toast('All invoices are shown')}/>}
        {page === 'Budget' && <BudgetPage budgets={budgets} transactions={transactions} savingsGoals={savingsGoals} onAdd={addBudget} onDelete={removeBudget} onAddGoal={addSavingsGoal} onAddContribution={addSavingsContribution} onDeleteGoal={removeSavingsGoal}/>}
        {page === 'Reports' && <ReportsPage income={income} expenses={expenses} transactions={transactions} period={period} setPeriod={setPeriod} onExport={exportReport} onRow={(transaction) => setModal({ transaction })}/>}
        {page === 'Settings' && <SettingsPage onToast={toast} theme={theme} onThemeChange={(nextTheme) => { setTheme(nextTheme); toast(`${nextTheme === 'dark' ? 'Dark' : 'Light'} mode enabled`) }}/>}
      </div>
      <Footer onToast={toast}/>
    </main>
    <AdditionalTransactionModal modal={modal} onClose={() => setModal(null)} form={form} setForm={setForm} onSubmitTransaction={addTransaction} customers={customers} onCreateInvoice={createInvoice} onCreateContact={createContact}/>
    {notice && <div className="toast"><span>✓</span>{notice}</div>}
  </div>
}
