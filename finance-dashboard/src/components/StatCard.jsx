import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function StatCard({ title, value, subtitle, icon: Icon, trend, trendValue, color = 'brand', className = '' }) {
  const colorMap = {
    brand: { bg: 'bg-brand/10', border: 'border-brand/20', icon: 'text-brand', text: 'text-brand' },
    blue: { bg: 'bg-accent-blue/10', border: 'border-accent-blue/20', icon: 'text-accent-blue', text: 'text-accent-blue' },
    purple: { bg: 'bg-accent-purple/10', border: 'border-accent-purple/20', icon: 'text-accent-purple', text: 'text-accent-purple' },
    amber: { bg: 'bg-accent-amber/10', border: 'border-accent-amber/20', icon: 'text-accent-amber', text: 'text-accent-amber' },
    red: { bg: 'bg-accent-red/10', border: 'border-accent-red/20', icon: 'text-accent-red', text: 'text-accent-red' },
  }
  const c = colorMap[color] || colorMap.brand

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus
  const trendColor = trend === 'up' ? 'text-brand' : trend === 'down' ? 'text-accent-red' : 'text-text-muted'

  return (
    <div className={`stat-card animate-slide-up ${className}`}>
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center`}>
          {Icon && <Icon size={18} className={c.icon} />}
        </div>
        {trendValue && (
          <div className={`flex items-center gap-1 text-xs font-mono ${trendColor}`}>
            <TrendIcon size={12} />
            {trendValue}
          </div>
        )}
      </div>
      <div>
        <p className="text-text-muted text-xs font-body uppercase tracking-wider">{title}</p>
        <p className={`text-2xl font-mono font-semibold mt-0.5 ${c.text}`}>{value}</p>
        {subtitle && <p className="text-text-muted text-xs font-body mt-1">{subtitle}</p>}
      </div>
    </div>
  )
}
