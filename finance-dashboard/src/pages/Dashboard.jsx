import { useState, useEffect } from 'react'
import { getTransactions } from '../api/axios'
import { useAuth } from '../context/AuthContext'
import StatCard from '../components/StatCard'
import TransactionTable from '../components/TransactionTable'
import PageHeader from '../components/PageHeader'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { Wallet, TrendingUp, TrendingDown, Activity } from 'lucide-react'

const CATEGORY_COLORS = ['#00d4aa', '#4f8ef7', '#9b6dff', '#f4a535', '#ff5252', '#00b4d8']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-bg-card border border-bg-border rounded-xl px-4 py-3 shadow-card text-xs font-mono">
      <p className="text-text-secondary mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>
          {p.name}: ₹{p.value?.toLocaleString('en-IN')}
        </p>
      ))}
    </div>
  )
}

function buildMonthlyData(transactions) {
  const map = {}
  transactions.forEach(tx => {
    const d = new Date(tx.date)
    const key = d.toLocaleString('en-IN', { month: 'short', year: '2-digit' })
    if (!map[key]) map[key] = { month: key, income: 0, expense: 0 }
    if (tx.type === 'income' || tx.amount > 0) map[key].income += Math.abs(tx.amount)
    else map[key].expense += Math.abs(tx.amount)
  })
  return Object.values(map).slice(-6)
}

function buildCategoryData(transactions) {
  const map = {}
  transactions
    .filter(tx => tx.type !== 'income' && tx.amount <= 0)
    .forEach(tx => {
      const cat = tx.category || 'Other'
      map[cat] = (map[cat] || 0) + Math.abs(tx.amount)
    })
  return Object.entries(map).map(([name, value]) => ({ name, value }))
}

// Fallback demo data
const DEMO_MONTHLY = [
  { month: 'Oct 24', income: 85000, expense: 42000 },
  { month: 'Nov 24', income: 92000, expense: 55000 },
  { month: 'Dec 24', income: 78000, expense: 61000 },
  { month: 'Jan 25', income: 95000, expense: 48000 },
  { month: 'Feb 25', income: 88000, expense: 52000 },
  { month: 'Mar 25', income: 102000, expense: 59000 },
]
const DEMO_CATEGORY = [
  { name: 'Food', value: 18000 },
  { name: 'Transport', value: 8500 },
  { name: 'Entertainment', value: 12000 },
  { name: 'Healthcare', value: 5000 },
  { name: 'Shopping', value: 15500 },
]
const DEMO_TRANSACTIONS = [
  { id: 1, description: 'Salary Credit', category: 'Salary', amount: 95000, date: '2025-03-01', type: 'income' },
  { id: 2, description: 'Grocery Store', category: 'Food', amount: -4200, date: '2025-03-03' },
  { id: 3, description: 'Metro Card Recharge', category: 'Transport', amount: -500, date: '2025-03-05' },
  { id: 4, description: 'Netflix Subscription', category: 'Entertainment', amount: -649, date: '2025-03-08' },
  { id: 5, description: 'Pharmacy', category: 'Healthcare', amount: -1200, date: '2025-03-10' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [usingDemo, setUsingDemo] = useState(false)

  useEffect(() => {
    getTransactions()
      .then(res => {
        const data = res.data?.transactions || res.data || []
        if (data.length) {
          setTransactions(data)
        } else {
          setTransactions(DEMO_TRANSACTIONS)
          setUsingDemo(true)
        }
      })
      .catch(() => {
        setTransactions(DEMO_TRANSACTIONS)
        setUsingDemo(true)
      })
      .finally(() => setLoading(false))
  }, [])

  const income = transactions.filter(t => t.type === 'income' || t.amount > 0).reduce((s, t) => s + Math.abs(t.amount), 0)
  const expense = transactions.filter(t => t.type !== 'income' && t.amount <= 0).reduce((s, t) => s + Math.abs(t.amount), 0)
  const balance = income - expense
  const savingsRate = income > 0 ? Math.round(((income - expense) / income) * 100) : 0

  const monthlyData = transactions.length ? buildMonthlyData(transactions) : DEMO_MONTHLY
  const categoryData = transactions.length ? buildCategoryData(transactions) : DEMO_CATEGORY

  return (
    <div className="page-enter p-6 space-y-6 max-w-7xl mx-auto">
      <PageHeader
        title={`Good morning, ${user?.name?.split(' ')[0] || 'there'} 👋`}
        subtitle="Here's your financial overview"
      />

      {usingDemo && (
        <div className="bg-accent-amber/10 border border-accent-amber/20 rounded-xl px-4 py-3 text-accent-amber text-xs font-mono flex items-center gap-2">
          <Activity size={13} />
          Showing demo data — connect your backend API to see real transactions.
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Balance"
          value={`₹${balance.toLocaleString('en-IN')}`}
          subtitle="Net worth"
          icon={Wallet}
          color="brand"
          trend="up"
          trendValue="+12%"
          className="stagger-1"
        />
        <StatCard
          title="Total Income"
          value={`₹${income.toLocaleString('en-IN')}`}
          subtitle="This period"
          icon={TrendingUp}
          color="blue"
          trend="up"
          trendValue="+8.3%"
          className="stagger-2"
        />
        <StatCard
          title="Total Expense"
          value={`₹${expense.toLocaleString('en-IN')}`}
          subtitle="This period"
          icon={TrendingDown}
          color="red"
          trend="down"
          trendValue="-3.1%"
          className="stagger-3"
        />
        <StatCard
          title="Savings Rate"
          value={`${savingsRate}%`}
          subtitle="Of income saved"
          icon={Activity}
          color="purple"
          trend={savingsRate >= 20 ? 'up' : 'down'}
          trendValue={`${savingsRate}%`}
          className="stagger-4"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Income vs Expense Area Chart */}
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display font-semibold text-text-primary text-sm">Income vs Expenses</h3>
              <p className="text-text-muted text-xs font-body mt-0.5">6-month trend</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-mono text-text-muted">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-brand" />Income</span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-accent-red" />Expense</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyData} margin={{ top: 5, right: 5, bottom: 0, left: -10 }}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4aa" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00d4aa" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff5252" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ff5252" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1a2540" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#4a5570', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#4a5570', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="income" name="Income" stroke="#00d4aa" strokeWidth={2} fill="url(#incomeGrad)" dot={false} activeDot={{ r: 4, fill: '#00d4aa' }} />
              <Area type="monotone" dataKey="expense" name="Expense" stroke="#ff5252" strokeWidth={2} fill="url(#expenseGrad)" dot={false} activeDot={{ r: 4, fill: '#ff5252' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Category Pie Chart */}
        <div className="card p-5">
          <div className="mb-5">
            <h3 className="font-display font-semibold text-text-primary text-sm">Spending by Category</h3>
            <p className="text-text-muted text-xs font-body mt-0.5">Expense breakdown</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
              >
                {categoryData.map((_, i) => (
                  <Cell key={i} fill={CATEGORY_COLORS[i % CATEGORY_COLORS.length]} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {categoryData.slice(0, 4).map((cat, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: CATEGORY_COLORS[i % CATEGORY_COLORS.length] }} />
                  <span className="text-text-secondary font-body">{cat.name}</span>
                </div>
                <span className="font-mono text-text-primary">₹{cat.value.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Bar Chart */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display font-semibold text-text-primary text-sm">Monthly Comparison</h3>
            <p className="text-text-muted text-xs font-body mt-0.5">Income vs Expenses bar view</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyData} barCategoryGap="35%" margin={{ top: 5, right: 5, bottom: 0, left: -10 }}>
            <CartesianGrid stroke="#1a2540" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#4a5570', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#4a5570', fontSize: 10, fontFamily: 'DM Mono' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="income" name="Income" fill="#00d4aa" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
            <Bar dataKey="expense" name="Expense" fill="#ff5252" radius={[4, 4, 0, 0]} fillOpacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Transactions */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display font-semibold text-text-primary text-sm">Recent Transactions</h3>
            <p className="text-text-muted text-xs font-body mt-0.5">Last {Math.min(5, transactions.length)} transactions</p>
          </div>
          <a href="/transactions" className="text-brand text-xs font-mono hover:underline">View all →</a>
        </div>
        <TransactionTable transactions={transactions.slice(0, 5)} loading={loading} />
      </div>
    </div>
  )
}
