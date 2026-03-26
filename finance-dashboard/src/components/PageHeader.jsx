export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h1 className="text-xl font-display font-bold text-text-primary tracking-tight">{title}</h1>
        {subtitle && <p className="text-text-muted text-sm font-body mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
