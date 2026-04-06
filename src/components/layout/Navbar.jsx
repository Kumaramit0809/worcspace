import { useState, useRef, useEffect } from 'react'
import { useAuth } from "../../auth/AuthContext";
import { LogoIcon, ChevronDownIcon, SearchIcon, BellIcon } from '../ui/Icons'

const WORKSPACES = ['Workspace 1', 'Workspace 2', 'Workspace 3']

const INITIAL_NOTIFICATIONS = [
  { id: 1, text: 'Knowledge Base "Product Docs" was created', time: '2m ago', unread: true },
  { id: 2, text: 'New embedding model available', time: '1h ago', unread: true },
  { id: 3, text: 'Vector store sync completed', time: '3h ago', unread: false },
  { id: 4, text: 'Agent "Support Bot" went live', time: 'Yesterday', unread: false },
]

export default function Navbar() {
  const { user, logout } = useAuth()   // ← real user data + logout

  const [workspaceOpen, setWorkspaceOpen] = useState(false)
  const [activeWorkspace, setActiveWorkspace] = useState('Workspace 1')
  const [notifOpen, setNotifOpen]   = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)

  const workspaceRef = useRef(null)
  const notifRef     = useRef(null)
  const profileRef   = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (workspaceRef.current && !workspaceRef.current.contains(e.target)) setWorkspaceOpen(false)
      if (notifRef.current     && !notifRef.current.contains(e.target))     setNotifOpen(false)
      if (profileRef.current   && !profileRef.current.contains(e.target))   setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const unreadCount = notifications.filter(n => n.unread).length
  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, unread: false })))

  return (
    <header className="h-14 bg-navy flex items-center px-4 gap-4 shrink-0 z-30 relative">

      {/* Logo + Workspace Switcher */}
      <div className="flex items-center gap-2.5 min-w-[200px]">
        <LogoIcon className="w-7 h-7 shrink-0" />
        <span className="text-white font-semibold text-sm tracking-wide">Worcspace</span>

        <div className="relative ml-1" ref={workspaceRef}>
          <button
            onClick={() => setWorkspaceOpen(v => !v)}
            className="flex items-center gap-1 text-white/80 text-xs font-medium bg-white/10 hover:bg-white/20 rounded px-2 py-0.5 transition-colors duration-150"
          >
            {activeWorkspace}
            <ChevronDownIcon className="w-3 h-3 shrink-0" />
          </button>

          {workspaceOpen && (
            <div className="absolute left-0 top-8 w-44 bg-white rounded-lg border border-slate-100 shadow-lg py-1 z-50">
              <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-400">Workspaces</p>
              {WORKSPACES.map(ws => (
                <button
                  key={ws}
                  onClick={() => { setActiveWorkspace(ws); setWorkspaceOpen(false) }}
                  className={`w-full text-left px-3 py-2 text-xs font-medium transition-colors duration-100 ${
                    ws === activeWorkspace ? 'text-primary bg-indigo-50' : 'text-slate-600 hover:bg-indigo-50 hover:text-primary'
                  }`}
                >
                  {ws}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-sm mx-auto">
        <label className="flex items-center gap-2.5 bg-white/10 hover:bg-white/15 transition-colors duration-150 rounded-lg px-3 h-8 cursor-text group">
          <SearchIcon className="w-3.5 h-3.5 text-white/50 group-hover:text-white/70 shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent text-white placeholder:text-white/40 text-xs focus:outline-none min-w-0"
          />
          <kbd className="text-white/30 text-xs font-mono hidden sm:inline">⌘K</kbd>
        </label>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 ml-auto">

        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(v => !v); setProfileOpen(false) }}
            className="relative flex items-center justify-center w-8 h-8 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-all duration-150"
          >
            <BellIcon className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center ring-1 ring-navy">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-10 w-80 bg-white rounded-xl border border-slate-100 shadow-xl z-50 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                <h3 className="text-sm font-semibold text-navy">Notifications</h3>
                <button onClick={markAllRead} className="text-xs text-primary font-medium hover:underline">
                  Mark all read
                </button>
              </div>
              <ul className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                {notifications.map(n => (
                  <li
                    key={n.id}
                    className={`flex gap-3 px-4 py-3 hover:bg-slate-50 cursor-pointer transition-colors duration-100 ${n.unread ? 'bg-indigo-50/40' : ''}`}
                  >
                    <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${n.unread ? 'bg-primary' : 'bg-slate-200'}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-navy leading-snug">{n.text}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="px-4 py-2.5 border-t border-slate-100 text-center">
                <span className="text-xs text-primary font-medium cursor-pointer hover:underline">View all notifications</span>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar — uses real user data */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setProfileOpen(v => !v); setNotifOpen(false) }}
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold hover:bg-primary-400 transition-colors duration-150 ring-2 ring-white/20 hover:ring-white/40"
          >
            {user?.initials ?? '?'}
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-10 w-56 bg-white rounded-xl border border-slate-100 shadow-xl z-50 overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
                  {user?.initials ?? '?'}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy truncate">{user?.name ?? '—'}</p>
                  <p className="text-xs text-slate-400 truncate">{user?.email ?? '—'}</p>
                </div>
              </div>

              {[
                { label: 'My Profile', icon: '👤' },
                { label: 'Settings',   icon: '⚙️' },
                { label: 'Billing',    icon: '💳' },
                { label: 'Help & Docs',icon: '📖' },
              ].map(item => (
                <button key={item.label} className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-600 hover:bg-indigo-50 hover:text-primary transition-colors duration-100">
                  <span>{item.icon}</span>
                  {item.label}
                </button>
              ))}

              <div className="border-t border-slate-100">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-red-500 hover:bg-red-50 transition-colors duration-100"
                >
                  <span>🚪</span>
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  )
}
