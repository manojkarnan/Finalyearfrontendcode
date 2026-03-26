import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { User, Mail, Shield, LogOut, Calendar, Key } from 'lucide-react'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const joinDate = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'N/A'

  return (
    <div className="page-enter p-6 space-y-6 max-w-2xl mx-auto">
      <PageHeader title="Profile" subtitle="Your account details" />

      {/* Avatar + name card */}
      <div className="card p-6 flex items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center shadow-glow-sm flex-shrink-0">
          <span className="text-brand font-display font-bold text-2xl uppercase">
            {user?.name?.[0] || user?.email?.[0] || 'U'}
          </span>
        </div>
        <div className="min-w-0">
          <h2 className="font-display font-bold text-xl text-text-primary truncate">
            {user?.name || 'User'}
          </h2>
          <p className="text-text-muted text-sm font-body truncate">{user?.email || 'No email'}</p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
            <span className="text-brand text-xs font-mono">Active</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="card p-6 space-y-1">
        <h3 className="font-display font-semibold text-text-primary text-sm mb-4">Account Information</h3>
        {[
          { icon: User, label: 'Full Name', value: user?.name || '—' },
          { icon: Mail, label: 'Email Address', value: user?.email || '—' },
          { icon: Shield, label: 'Role', value: user?.role || 'Standard User' },
          { icon: Calendar, label: 'Member Since', value: joinDate },
          { icon: Key, label: 'User ID', value: user?.id ? `#${user.id}` : '—' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center justify-between py-3 border-b border-bg-border last:border-0">
            <div className="flex items-center gap-3">
              <Icon size={15} className="text-text-muted" />
              <span className="text-text-secondary text-sm font-body">{label}</span>
            </div>
            <span className="text-text-primary text-sm font-mono">{value}</span>
          </div>
        ))}
      </div>

      {/* Danger zone */}
      <div className="card p-6 border-accent-red/20">
        <h3 className="font-display font-semibold text-text-primary text-sm mb-1">Session</h3>
        <p className="text-text-muted text-xs font-body mb-4">You are currently signed in to FinanceOS.</p>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-accent-red/10 border border-accent-red/20 text-accent-red font-body text-sm rounded-xl px-5 py-2.5 hover:bg-accent-red/20 active:scale-[0.98] transition-all duration-200"
        >
          <LogOut size={15} />
          Sign Out
        </button>
      </div>
    </div>
  )
}
