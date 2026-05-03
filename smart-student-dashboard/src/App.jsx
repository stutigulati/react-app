import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import { Layout } from './components/Layout'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { Dashboard } from './pages/Dashboard'
import { Tasks } from './pages/Tasks'
import { Notes } from './pages/Notes'
import { ApiData } from './pages/ApiData'
import { Calendar } from './pages/Calendar'
import { Documents } from './pages/Documents'
import { Boards } from './pages/Boards'
import {
  Messenger,
  Feed,
  Collabs,
  Drive,
  Webmail,
  Workgroups,
} from './pages/WorkspacePlaceholders'

/** Auth gate — no chrome; passes through to nested layout routes. */
function RequireAuth() {
  const { isAuthenticated, hydrated } = useAuth()

  if (!hydrated) {
    return <p className="page-muted layout__loading">Loading…</p>
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<RequireAuth />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/api" element={<ApiData />} />
          <Route path="/messenger" element={<Messenger />} />
          <Route path="/feed" element={<Feed />} />
          <Route path="/collabs" element={<Collabs />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/boards" element={<Boards />} />
          <Route path="/drive" element={<Drive />} />
          <Route path="/webmail" element={<Webmail />} />
          <Route path="/workgroups" element={<Workgroups />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
