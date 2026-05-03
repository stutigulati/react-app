import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

/**
 * Dashboard shell: fixed top navbar + fixed sidebar + scrollable main (Outlet).
 */
export function Layout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px)')
    const onChange = () => setMobileSidebarOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="dashboard-shell">
      <Navbar onMenuClick={() => setMobileSidebarOpen(true)} />
      <div className="dashboard-body">
        <Sidebar
          mobileOpen={mobileSidebarOpen}
          onMobileClose={() => setMobileSidebarOpen(false)}
        />
        <main className="dashboard-main">
          <div className="dashboard-main__inner">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
