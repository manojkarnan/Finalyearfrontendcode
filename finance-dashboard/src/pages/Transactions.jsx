import { useState, useEffect } from 'react'
import { getTransactions, addTransaction, deleteTransaction } from '../api/axios'
import TransactionTable from '../components/TransactionTable'
import PageHeader from '../components/PageHeader'
import { Plus, X, Filter } from 'lucide-react'

const CATEGORIES = ['Food', 'Transport', 'Entertainment', 'Healthcare', 'Shopping', 'Salary', 'Other']
const TYPES = ['expense', 'income']

const EMPTY_FORM = { description: '', category: 'Food', amount: '', date: '', type: 'expense' }

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [deleteId, setDeleteId] = useState(null)

  const fetchTx = async () => {
    try {
      const res = await getTransactions()
      setTransactions(res.data?.transactions || res.data || [])
    } catch {
      setTransactions([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTx() }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.description || !form.amount || !form.date) {
      setError('Description, amount, and date are required.')
      return
    }
    setSubmitting(true)
    try {
      const payload = {
        ...form,
        amount: form.type === 'expense' ? -Math.abs(Number(form.amount)) : Math.abs(Number(form.amount)),
      }
      await addTransaction(payload)
      setForm(EMPTY_FORM)
      setShowForm(false)
      setError('')
      fetchTx()
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add transaction.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    setDeleteId(id)
    try {
      await deleteTransaction(id)
      setTransactions(prev => prev.filter(t => t.id !== id))
    } catch {
      // fail silently — could add toast here
    } finally {
      setDeleteId(null)
    }
  }

  const filtered = filterType === 'all'
    ? transactions
    : filterType === 'income'
      ? transactions.filter(t => t.type === 'income' || t.amount > 0)
      : transactions.filter(t => t.type !== 'income' && t.amount <= 0)

  return (
    <div className="page-enter p-6 space-y-6 max-w-5xl mx-auto">
      <PageHeader
        title="Transactions"
        subtitle={`${transactions.length} total transactions`}
        action={
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
            {showForm ? <X size={14} /> : <Plus size={14} />}
            {showForm ? 'Cancel' : 'Add Transaction'}
          </button>
        }
      />

      {/* Add Form */}
      {showForm && (
        <div className="card p-6 animate-slide-up">
          <h3 className="font-display font-semibold text-text-primary text-sm mb-5">New Transaction</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="sm:col-span-2 lg:col-span-1">
              <label className="block text-text-secondary text-xs font-mono mb-1.5 uppercase tracking-wider">Description</label>
              <input name="description" value={form.description} onChange={handleChange} placeholder="e.g. Grocery shopping" className="input-field" />
            </div>

            <div>
              <label className="block text-text-secondary text-xs font-mono mb-1.5 uppercase tracking-wider">Category</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-text-secondary text-xs font-mono mb-1.5 uppercase tracking-wider">Type</label>
              <select name="type" value={form.type} onChange={handleChange} className="input-field">
                {TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-text-secondary text-xs font-mono mb-1.5 uppercase tracking-wider">Amount (₹)</label>
              <input name="amount" type="number" min="0" value={form.amount} onChange={handleChange} placeholder="0.00" className="input-field" />
            </div>

            <div>
              <label className="block text-text-secondary text-xs font-mono mb-1.5 uppercase tracking-wider">Date</label>
              <input name="date" type="date" value={form.date} onChange={handleChange} className="input-field" />
            </div>

            <div className="sm:col-span-2 lg:col-span-3 flex flex-col gap-3">
              {error && (
                <div className="bg-accent-red/10 border border-accent-red/20 rounded-xl px-4 py-3 text-accent-red text-sm font-body">
                  {error}
                </div>
              )}
              <div className="flex gap-3">
                <button type="submit" disabled={submitting} className="btn-primary flex items-center gap-2">
                  {submitting ? <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin" /> : <Plus size={14} />}
                  Add Transaction
                </button>
                <button type="button" onClick={() => { setShowForm(false); setForm(EMPTY_FORM); setError('') }} className="btn-secondary">
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Filter + Table */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
          <h3 className="font-display font-semibold text-text-primary text-sm">Transaction History</h3>
          <div className="flex items-center gap-2">
            <Filter size={13} className="text-text-muted" />
            {['all', 'income', 'expense'].map(f => (
              <button
                key={f}
                onClick={() => setFilterType(f)}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg transition-all duration-200 ${
                  filterType === f
                    ? 'bg-brand/10 text-brand border border-brand/20'
                    : 'text-text-muted hover:text-text-secondary border border-transparent hover:border-bg-border'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <TransactionTable
          transactions={filtered}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </div>
  )
}
