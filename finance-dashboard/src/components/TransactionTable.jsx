import { Trash2, TrendingUp, TrendingDown, Tag } from 'lucide-react'

const categoryColors = {
  Food: 'text-accent-amber bg-accent-amber/10 border-accent-amber/20',
  Transport: 'text-accent-blue bg-accent-blue/10 border-accent-blue/20',
  Entertainment: 'text-accent-purple bg-accent-purple/10 border-accent-purple/20',
  Healthcare: 'text-brand bg-brand/10 border-brand/20',
  Shopping: 'text-accent-red bg-accent-red/10 border-accent-red/20',
  Salary: 'text-brand bg-brand/10 border-brand/20',
  Other: 'text-text-secondary bg-bg-hover border-bg-border',
}

function CategoryBadge({ category }) {
  const cls = categoryColors[category] || categoryColors.Other
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md border ${cls}`}>
      <Tag size={9} />
      {category}
    </span>
  )
}

export default function TransactionTable({ transactions = [], onDelete, loading }) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-bg-hover rounded-xl animate-pulse" />
        ))}
      </div>
    )
  }

  if (!transactions.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-14 h-14 rounded-2xl bg-bg-hover border border-bg-border flex items-center justify-center mb-4">
          <TrendingUp size={24} className="text-text-muted" />
        </div>
        <p className="text-text-secondary font-body text-sm">No transactions yet</p>
        <p className="text-text-muted text-xs mt-1">Add your first transaction to get started</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-bg-border">
            <th className="text-left text-text-muted font-mono text-[10px] uppercase tracking-wider pb-3 pr-4">Description</th>
            <th className="text-left text-text-muted font-mono text-[10px] uppercase tracking-wider pb-3 pr-4">Category</th>
            <th className="text-left text-text-muted font-mono text-[10px] uppercase tracking-wider pb-3 pr-4">Date</th>
            <th className="text-right text-text-muted font-mono text-[10px] uppercase tracking-wider pb-3 pr-4">Amount</th>
            {onDelete && <th className="pb-3 w-10" />}
          </tr>
        </thead>
        <tbody className="divide-y divide-bg-border">
          {transactions.map((tx, i) => {
            const isIncome = tx.type === 'income' || tx.amount > 0
            return (
              <tr
                key={tx.id || i}
                className="hover:bg-bg-hover/50 transition-colors group"
                style={{ animationDelay: `${i * 0.04}s` }}
              >
                <td className="py-3.5 pr-4">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isIncome ? 'bg-brand/10 border border-brand/20' : 'bg-accent-red/10 border border-accent-red/20'
                    }`}>
                      {isIncome
                        ? <TrendingUp size={12} className="text-brand" />
                        : <TrendingDown size={12} className="text-accent-red" />
                      }
                    </div>
                    <span className="text-text-primary font-body text-sm truncate max-w-[160px]">
                      {tx.description || 'Transaction'}
                    </span>
                  </div>
                </td>
                <td className="py-3.5 pr-4">
                  <CategoryBadge category={tx.category} />
                </td>
                <td className="py-3.5 pr-4">
                  <span className="text-text-secondary font-mono text-xs">
                    {tx.date ? new Date(tx.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                  </span>
                </td>
                <td className="py-3.5 pr-4 text-right">
                  <span className={`font-mono font-semibold text-sm ${isIncome ? 'text-brand' : 'text-accent-red'}`}>
                    {isIncome ? '+' : '-'}₹{Math.abs(tx.amount).toLocaleString('en-IN')}
                  </span>
                </td>
                {onDelete && (
                  <td className="py-3.5">
                    <button
                      onClick={() => onDelete(tx.id)}
                      className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-text-muted hover:text-accent-red hover:bg-accent-red/10 transition-all duration-200"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
