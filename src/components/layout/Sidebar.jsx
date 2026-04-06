import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import {
  AgentsIcon,
  AIModelsIcon,
  LibraryIcon,
  PublishedIcon,
  MachinesIcon,
  QueuesIcon,
  TriggersIcon,
  JobsIcon,
  ExecutionsIcon,
  VaultIcon,
  KnowledgeBaseIcon,
  KeyStoreIcon,
  TenantIcon,
  IntegrationsIcon,
  ChartBarIcon,
} from '../ui/Icons'

const NAV_ITEMS = [
  {
    group: 'My Projects',
    items: [
      { icon: AgentsIcon,        label: 'Agents',         to: '/agents' },
      { icon: AIModelsIcon,      label: 'AI Models',      to: '/ai-models' },
      { icon: LibraryIcon,       label: 'Library',        to: '/library' },
    ],
  },
  {
    group: 'Orchestrator',
    items: [
      { icon: PublishedIcon,     label: 'Published',      to: '/published' },
      { icon: MachinesIcon,      label: 'Machines',       to: '/machines' },
      { icon: QueuesIcon,        label: 'Queues',         to: '/queues' },
      { icon: TriggersIcon,      label: 'Triggers',       to: '/triggers' },
      { icon: JobsIcon,          label: 'Jobs',           to: '/jobs' },
      { icon: ExecutionsIcon,    label: 'Executions',     to: '/executions' },
      { icon: VaultIcon,         label: 'Vault',          to: '/vault' },
      { icon: KnowledgeBaseIcon, label: 'Knowledge Base', to: '/knowledge-base' },
      { icon: KeyStoreIcon,      label: 'Key Store',      to: '/key-store' },
    ],
  },
  {
    group: 'Admin',
    items: [
      { icon: TenantIcon,        label: 'Tenant',         to: '/tenant' },
      { icon: IntegrationsIcon,  label: 'Integrations',   to: '/integrations' },
      { icon: ChartBarIcon,      label: 'Analytics',      to: '/analytics' },
    ],
  },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`
        flex flex-col shrink-0 bg-navy border-r border-white/5
        transition-all duration-200 ease-in-out
        ${collapsed ? 'w-16' : 'w-56'}
      `}
      style={{ minHeight: '100vh' }}
    >
      {/* ── Logo + Collapse Toggle ── */}
      <div className="flex items-center justify-between px-3 h-14 shrink-0 border-b border-white/5">
        
        <button
          onClick={() => setCollapsed(v => !v)}
          className={`
            flex items-center justify-center w-7 h-7 rounded-md
            text-white/40 hover:text-white hover:bg-white/10
            transition-colors duration-150
            ${collapsed ? 'mx-auto' : ''}
          `}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {/* Simple chevron icon — swap with your ChevronIcon if available */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d={collapsed ? 'M5 3l4 4-4 4' : 'M9 3L5 7l4 4'}
              stroke="currentColor" strokeWidth="1.5"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* ── Nav Groups ── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4 scrollbar-hide">
        {NAV_ITEMS.map(({ group, items }) => (
          <div key={group}>
            {/* Group label — hidden when collapsed */}
            {!collapsed && (
              <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-widest text-white/25">
                {group}
              </p>
            )}

            <ul className="space-y-0.5">
              {items.map(({ icon: Icon, label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) => `
                      flex items-center gap-2.5 px-2 py-2 rounded-lg text-xs font-medium
                      transition-colors duration-150 group
                      ${isActive
                        ? 'bg-primary/20 text-white'
                        : 'text-white/45 hover:text-white hover:bg-white/8'
                      }
                      ${collapsed ? 'justify-center' : ''}
                    `}
                    title={collapsed ? label : undefined}
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          className={`w-4 h-4 shrink-0 transition-colors duration-150
                            ${isActive ? 'text-primary' : 'text-white/40 group-hover:text-white/70'}
                          `}
                        />
                        {!collapsed && <span>{label}</span>}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* ── User Card + Logout ── */}
      <div className="shrink-0 border-t border-white/5 p-2 space-y-1">
        {/* User info — hidden when collapsed */}
        {!collapsed && user && (
          <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-white/4">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-white text-[11px] font-bold shrink-0">
              {user.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-white/35 truncate">{user.email}</p>
            </div>
          </div>
        )}

        {/* Logout button */}
        <button
          onClick={logout}
          className={`
            w-full flex items-center gap-2.5 px-2 py-2 rounded-lg
            text-xs font-medium text-red-400/70
            hover:text-red-400 hover:bg-red-500/10
            transition-colors duration-150
            ${collapsed ? 'justify-center' : ''}
          `}
          title={collapsed ? 'Sign Out' : undefined}
        >
          {/* Door/logout icon */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
            <path d="M6 2H3a1 1 0 00-1 1v10a1 1 0 001 1h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M10 11l3-3-3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  )
}
