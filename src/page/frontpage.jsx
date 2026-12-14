import PublicFooter from '../component/publicfooter.jsx'
import './frontpage.css'

const features = [
  { icon: '↗', title: 'Income and expenses', copy: 'Record money coming in and going out. Sort entries by category and see the latest activity together.' },
  { icon: '▤', title: 'Invoices and payments', copy: 'Create invoices, review what is outstanding, and update payment status as money comes in.' },
  { icon: '♙', title: 'Customers and suppliers', copy: 'Keep contact details and balances close to the work and purchases they relate to.' },
  { icon: '▥', title: 'Reports that make sense', copy: 'Review income, expenses, and net profit in one place when it’s time to take stock.' },
]

const steps = [
  { number: '01', title: 'Record what happened', copy: 'Add income and expenses with a date, category, amount, and the person or business involved.' },
  { number: '02', title: 'Keep payments in view', copy: 'Create an invoice and see which ones are paid, awaiting payment, or overdue.' },
  { number: '03', title: 'Review the whole picture', copy: 'Use the dashboard and reports to understand your cash flow and what still needs attention.' },
]

const useCases = [
  { title: 'Independent professionals', copy: 'Keep client work, incoming payments, and everyday costs organized as you move between projects.' },
  { title: 'Small creative studios', copy: 'See customer balances, supplier costs, and recent transactions without juggling separate lists.' },
  { title: 'Service businesses', copy: 'Prepare invoices, follow payment status, and check how income compares with expenses.' },
]

const faqs = [
  { question: 'Do I need bookkeeping experience?', answer: 'No. Ledgerly groups common tasks—transactions, invoices, customers, suppliers, and reports—into separate, straightforward screens.' },
  { question: 'Can I connect a bank account?', answer: 'Bank connections aren’t available in this preview. Transactions are entered manually.' },
  { question: 'Can I email invoices to customers?', answer: 'You can create invoices and track their payment status in this preview. Sending invoices by email isn’t connected yet.' },
  { question: 'Does sign-up create a real account?', answer: 'Not yet. The sign-up screen demonstrates the flow, but account creation and secure sign-in need an authentication service.' },
]

export default function FrontPage({ onGetStarted, onLogin, onToast }) {
  return <main className="public-page">
    <header className="public-nav">
      <a className="brand" href="#home"><span className="brand-mark">l</span><span>ledgerly<span className="brand-dot">.</span></span></a>
      <nav aria-label="Main navigation"><a href="#features">What you can do</a><a href="#how-it-works">How it works</a><a href="#faq">FAQ</a></nav>
      <div><button className="public-login" onClick={onLogin}>Log in</button><button className="button button-primary" onClick={onGetStarted}>Get started <span>→</span></button></div>
    </header>

    <section className="landing-hero" id="home">
      <div className="hero-copy">
        <span className="hero-kicker"><i/> A clearer view of your business</span>
        <h1>Good books.<br/><em>Clear mind.</em></h1>
        <p>Know what came in, what went out, who still owes you, and what your business can do next. Ledgerly brings everyday bookkeeping into one calm workspace.</p>
        <div className="hero-actions"><button className="button button-primary" onClick={onGetStarted}>Get started <span>→</span></button><button className="hero-secondary" onClick={onLogin}><span className="play-icon">↗</span> I already have an account</button></div>
        <div className="hero-note"><span className="mini-avatars"><i>A</i><i>M</i><i>J</i></span><span>Made for independent work and small teams</span></div>
      </div>
      <div className="preview-frame" aria-label="Illustration of the Ledgerly dashboard">
        <div className="preview-window"><div className="preview-top"><span className="preview-brand"><i>l</i> ledgerly</span><span>Studio Acme <b>⌄</b></span></div><div className="preview-body"><div className="preview-greeting"><small>YOUR BUSINESS OVERVIEW</small><strong>Your business, at a glance.</strong></div><div className="preview-stats"><div><small>Total balance</small><b>₦24,680</b><i>Cash position</i></div><div><small>Income</small><b>₦8,240</b><i>Recorded this period</i></div></div><div className="preview-chart"><div className="preview-chart-head"><span>Cash flow</span><small>This month ⌄</small></div><div className="preview-bars">{[31,46,38,64,50,77,55,86,61,76,53,94].map((height,index)=><i key={index} style={{height:`${height}%`,animationDelay:`${index*45}ms`}}/>)}</div><div className="preview-months"><span>Jan</span><span>Apr</span><span>Aug</span><span>Dec</span></div></div><div className="preview-transaction"><span><i>NS</i><b>Website redesign<small>Northstar Studio</small></b></span><strong>+₦2,450</strong></div></div></div>
        <span className="hero-spark spark-one">✳</span><span className="hero-spark spark-two">✦</span>
      </div>
    </section>

    <section className="landing-feature-section" id="features">
      <div className="landing-section-heading"><span className="eyebrow">THE EVERYDAY MONEY WORK</span><h2>One workspace for the<br/>details behind your business.</h2><p>Keep the essentials connected, from the first transaction to the monthly review.</p></div>
      <div className="landing-feature-grid">{features.map((feature) => <article className="landing-feature-card" key={feature.title}><span className="feature-icon">{feature.icon}</span><h3>{feature.title}</h3><p>{feature.copy}</p></article>)}</div>
    </section>

    <section className="workflow-section" id="how-it-works">
      <div className="landing-section-heading"><span className="eyebrow">A SIMPLE RHYTHM</span><h2>From daily entries<br/>to a clearer month.</h2><p>Ledgerly helps keep small bookkeeping tasks moving, so you can check in on the business without starting from scratch.</p></div>
      <div className="workflow-steps">{steps.map((step) => <article className="workflow-step" key={step.number}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></article>)}</div>
    </section>

    <section className="audience-section">
      <div className="landing-section-heading"><span className="eyebrow">MADE FOR REAL WORKDAYS</span><h2>Useful when you’re<br/>doing a little of everything.</h2><p>Ledgerly is designed for people who want a clear view of the numbers without building a complicated finance system.</p></div>
      <div className="audience-grid">{useCases.map((useCase, index) => <article className="audience-card" key={useCase.title}><span>0{index + 1}</span><h3>{useCase.title}</h3><p>{useCase.copy}</p><button onClick={onGetStarted}>Explore Ledgerly <b>→</b></button></article>)}</div>
    </section>

    <section className="faq-section" id="faq">
      <div className="landing-section-heading"><span className="eyebrow">GOOD TO KNOW</span><h2>Questions, answered.</h2><p>A quick look at what you can do in Ledgerly today.</p></div>
      <div className="faq-list">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<span>＋</span></summary><p>{faq.answer}</p></details>)}</div>
    </section>

    <section className="landing-cta"><div><span className="eyebrow">A FRESH START FOR YOUR FINANCES</span><h2>Make room for the<br/><em>work that matters.</em></h2><p>Start with a clearer picture of the money moving through your business.</p></div><button className="button button-primary" onClick={onGetStarted}>Open your workspace <span>→</span></button><span className="cta-decoration">l</span></section>
    <PublicFooter onLogin={onLogin} onNavigate={() => onLogin()} onToast={onToast}/>
  </main>
}
