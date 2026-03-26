import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
  LayoutDashboard,
  ArrowLeftRight,
  BrainCircuit,
  User,
  LogOut,
  Zap,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { to: '/loan-predict', icon: BrainCircuit, label: 'Loan Predict' },
  { to: '/profile', icon: User, label: 'Profile' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-bg-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center shadow-glow-sm">
            <Zap size={16} className="text-bg fill-bg" />
          </div>
          <span className="font-display font-bold text-lg text-text-primary tracking-tight">
            Finance<span className="text-brand">OS</span>
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="text-text-muted text-[10px] font-mono uppercase tracking-widest px-3 mb-3">
          Navigation
        </p>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body transition-all duration-200 group ${
                isActive
                  ? 'bg-brand/10 text-brand border border-brand/20'
                  : 'text-text-secondary hover:bg-bg-hover hover:text-text-primary'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={17}
                  className={`transition-colors ${isActive ? 'text-brand' : 'text-text-muted group-hover:text-text-secondary'}`}
                />
                <span>{label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand animate-pulse-glow" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="px-3 py-4 border-t border-bg-border space-y-1">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-bg-hover border border-bg-border">
          <div className="w-7 h-7 rounded-lg bg-brand-dim border border-brand/20 flex items-center justify-center">
            <span className="text-brand font-display text-xs font-bold uppercase">
              {user?.name?.[0] || user?.email?.[0] || 'U'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-text-primary text-xs font-semibold truncate">
              {user?.name || 'User'}
            </p>
            <p className="text-text-muted text-[10px] truncate">{user?.email || ''}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-body text-text-secondary hover:bg-accent-red/10 hover:text-accent-red transition-all duration-200 group"
        >
          <LogOut size={15} className="text-text-muted group-hover:text-accent-red transition-colors" />
          Sign out
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-bg-card border-r border-bg-border h-screen sticky top-0 shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-bg-card/90 backdrop-blur border-b border-bg-border px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-brand rounded-lg flex items-center justify-center">
            <Zap size={13} className="text-bg fill-bg" />
          </div>
          <span className="font-display font-bold text-base text-text-primary">
            Finance<span className="text-brand">OS</span>
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-text-secondary hover:text-text-primary transition-colors"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-bg/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)}>
          <aside
            className="absolute left-0 top-0 bottom-0 w-64 bg-bg-card border-r border-bg-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pt-16">
              <SidebarContent />
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
