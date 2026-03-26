import { useState } from 'react'
import { predictLoan } from '../api/axios'
import PageHeader from '../components/PageHeader'
import { BrainCircuit, CheckCircle2, AlertTriangle, ChevronRight, Info } from 'lucide-react'

const EMPLOYMENT_TYPES = ['Salaried', 'Self-Employed', 'Business Owner', 'Freelancer', 'Unemployed']

const EMPTY_FORM = {
  age: '',
  income: '',
  credit_score: '',
  loan_amount: '',
  employment_type: 'Salaried',
}

const FieldInfo = ({ label, hint, children }) => (
  <div>
    <div className="flex items-center gap-1.5 mb-1.5">
      <label className="block text-text-secondary text-xs font-mono uppercase tracking-wider">{label}</label>
      {hint && (
        <div className="group relative">
          <Info size={11} className="text-text-muted cursor-help" />
          <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 w-40 text-[10px] font-body text-text-secondary bg-bg-card border border-bg-border rounded-lg px-2.5 py-2 z-10">
            {hint}
          </div>
        </div>
      )}
    </div>
    {children}
  </div>
)

export default function LoanPredict() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (error) setError('')
    if (result) setResult(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { age, income, credit_score, loan_amount } = form
    if (!age || !income || !credit_score || !loan_amount) {
      setError('Please fill in all required fields.')
      return
    }
    if (Number(credit_score) < 300 || Number(credit_score) > 900) {
      setError('Credit score must be between 300 and 900.')
      return
    }
    setLoading(true)
    setResult(null)
    try {
      const payload = {
        age: Number(age),
        income: Number(income),
        credit_score: Number(credit_score),
        loan_amount: Number(loan_amount),
        employment_type: form.employment_type,
      }
      const res = await predictLoan(payload)
      setResult(res.data)
    } catch (err) {
      // Simulate result for demo if backend not connected
      if (err.code === 'ERR_NETWORK' || err.response?.status >= 500) {
        const score = Number(credit_score)
        const ratio = Number(loan_amount) / Number(income)
        const approved = score >= 700 && ratio <= 5
        setResult({
          prediction: approved ? 'approved' : 'high_risk',
          confidence: approved ? 87 : 72,
          demo: true,
        })
      } else {
        setError(err.response?.data?.detail || 'Prediction failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const isApproved = result?.prediction === 'approved' || result?.prediction === 'Loan Approved'

  return (
    <div className="page-enter p-6 space-y-6 max-w-3xl mx-auto">
      <PageHeader
        title="Loan Prediction"
        subtitle="AI-powered loan eligibility assessment"
      />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Form */}
        <div className="lg:col-span-3 card p-6">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center">
              <BrainCircuit size={18} className="text-accent-purple" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-text-primary text-sm">Eligibility Check</h3>
              <p className="text-text-muted text-xs font-body">Fill in your financial profile</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FieldInfo label="Age" hint="Must be between 18 and 70">
                <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="e.g. 28" min="18" max="70" className="input-field" />
              </FieldInfo>
              <FieldInfo label="Annual Income (₹)" hint="Your gross annual income">
                <input name="income" type="number" value={form.income} onChange={handleChange} placeholder="e.g. 600000" min="0" className="input-field" />
              </FieldInfo>
              <FieldInfo label="Credit Score" hint="CIBIL score: 300–900">
                <input name="credit_score" type="number" value={form.credit_score} onChange={handleChange} placeholder="e.g. 750" min="300" max="900" className="input-field" />
              </FieldInfo>
              <FieldInfo label="Loan Amount (₹)" hint="Total loan amount requested">
                <input name="loan_amount" type="number" value={form.loan_amount} onChange={handleChange} placeholder="e.g. 500000" min="0" className="input-field" />
              </FieldInfo>
            </div>

            <FieldInfo label="Employment Type">
              <select name="employment_type" value={form.employment_type} onChange={handleChange} className="input-field">
                {EMPLOYMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </FieldInfo>

            {error && (
              <div className="bg-accent-red/10 border border-accent-red/20 rounded-xl px-4 py-3 text-accent-red text-sm font-body">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 mt-2">
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                  Analysing...
                </>
              ) : (
                <>
                  <BrainCircuit size={15} />
                  Check Eligibility
                  <ChevronRight size={14} className="ml-auto" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Result Panel */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {result ? (
            <div className={`card p-6 animate-slide-up border ${isApproved ? 'border-brand/30 shadow-glow' : 'border-accent-red/30'}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${isApproved ? 'bg-brand/10' : 'bg-accent-red/10'}`}>
                {isApproved
                  ? <CheckCircle2 size={28} className="text-brand" />
                  : <AlertTriangle size={28} className="text-accent-red" />
                }
              </div>
              <h3 className={`font-display font-bold text-xl mb-1 ${isApproved ? 'text-brand' : 'text-accent-red'}`}>
                {isApproved ? 'Loan Approved' : 'High Risk'}
              </h3>
              <p className="text-text-secondary text-sm font-body mb-4">
                {isApproved
                  ? 'Your profile meets the eligibility criteria. You may proceed with your application.'
                  : 'Your profile presents elevated risk factors. Consider improving your credit score or reducing the loan amount.'}
              </p>

              {result.confidence && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-text-muted">
                    <span>Model Confidence</span>
                    <span className={isApproved ? 'text-brand' : 'text-accent-red'}>{result.confidence}%</span>
                  </div>
                  <div className="h-1.5 bg-bg-border rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${isApproved ? 'bg-brand' : 'bg-accent-red'}`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                </div>
              )}

              {result.demo && (
                <p className="text-text-muted text-[10px] font-mono mt-4 pt-4 border-t border-bg-border">
                  ⚡ Demo result — connect backend for real predictions
                </p>
              )}
            </div>
          ) : (
            <div className="card p-6 border-dashed border-bg-border flex flex-col items-center justify-center text-center h-full min-h-[200px]">
              <BrainCircuit size={32} className="text-text-muted mb-3" />
              <p className="text-text-secondary text-sm font-body">Result will appear here</p>
              <p className="text-text-muted text-xs mt-1">Fill the form and submit</p>
            </div>
          )}

          {/* Tips card */}
          <div className="card p-5">
            <h4 className="font-display text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">Eligibility Tips</h4>
            <ul className="space-y-2 text-xs font-body text-text-muted">
              {[
                'Maintain a CIBIL score above 700',
                'Keep loan-to-income ratio under 5x',
                'Stable employment improves approval odds',
                'No existing loan defaults',
              ].map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-brand mt-0.5">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
