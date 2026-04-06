import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext'
import AuthPage from './auth/AuthPage'
import Layout from './components/layout/Layout'
import KnowledgeBasePage from './pages/KnowledgeBasePage'

function ComingSoon({ title }) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
        <svg className="w-8 h-8 text-primary/40" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M16 10v6M16 20v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </div>
      <h2 className="text-lg font-bold text-navy">{title}</h2>
      <p className="text-sm text-slate-400 mt-1">This section is coming soon.</p>
    </div>
  )
}

function AppShell() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-navy text-white/40 text-sm">
        Loading...
      </div>
    )
  }

  if (!user) return <AuthPage />

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"              element={<Navigate to="/knowledge-base" replace />} />
        <Route path="/knowledge-base" element={<Layout><KnowledgeBasePage /></Layout>} />
        <Route path="/agents"        element={<Layout><ComingSoon title="Agents" /></Layout>} />
        <Route path="/ai-models"     element={<Layout><ComingSoon title="AI Models" /></Layout>} />
        <Route path="/library"       element={<Layout><ComingSoon title="Library" /></Layout>} />
        <Route path="/published"     element={<Layout><ComingSoon title="Published" /></Layout>} />
        <Route path="/machines"      element={<Layout><ComingSoon title="Machines" /></Layout>} />
        <Route path="/queues"        element={<Layout><ComingSoon title="Queues" /></Layout>} />
        <Route path="/triggers"      element={<Layout><ComingSoon title="Triggers" /></Layout>} />
        <Route path="/jobs"          element={<Layout><ComingSoon title="Jobs" /></Layout>} />
        <Route path="/executions"    element={<Layout><ComingSoon title="Executions" /></Layout>} />
        <Route path="/vault"         element={<Layout><ComingSoon title="Vault" /></Layout>} />
        <Route path="/key-store"     element={<Layout><ComingSoon title="Key Store" /></Layout>} />
        <Route path="/tenant"        element={<Layout><ComingSoon title="Tenant" /></Layout>} />
        <Route path="/integrations"  element={<Layout><ComingSoon title="Integrations" /></Layout>} />
        <Route path="/analytics"     element={<Layout><ComingSoon title="Analytics" /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}