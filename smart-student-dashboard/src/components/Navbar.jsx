import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  FiMenu,
  FiLayout,
  FiCheckSquare,
  FiFileText,
  FiCloud,
  FiSearch,
  FiMoon,
  FiSun,
  FiLogOut,
  FiUser,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const tabClass = ({ isActive }) =>
  `navbar-tab${isActive ? ' navbar-tab--active' : ''}`

export function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="navbar navbar--top">
      <div className="navbar__start">
        <button
          type="button"
          className="btn btn--icon navbar__menu-btn"
          onClick={onMenuClick}
          aria-label="Open sidebar"
        >
          <FiMenu size={22} />
        </button>
        <NavLink to="/dashboard" className="navbar__logo">
          <FiLayout className="navbar__logo-icon" aria-hidden />
          <span>Smart Student Dashboard</span>
        </NavLink>
      </div>

      <nav className="navbar__tabs" aria-label="Primary">
        <NavLink to="/dashboard" className={tabClass} end>
          <FiLayout className="navbar-tab__icon" aria-hidden />
          Dashboard
        </NavLink>
        <NavLink to="/tasks" className={tabClass}>
          <FiCheckSquare className="navbar-tab__icon" aria-hidden />
          Tasks
        </NavLink>
        <NavLink to="/notes" className={tabClass}>
          <FiFileText className="navbar-tab__icon" aria-hidden />
          Notes
        </NavLink>
        <NavLink to="/api" className={tabClass}>
          <FiCloud className="navbar-tab__icon" aria-hidden />
          API Data
        </NavLink>
      </nav>

      <div className="navbar__end">
        <div className={`navbar-search${searchOpen ? ' navbar-search--open' : ''}`}>
          <button
            type="button"
            className="btn btn--icon navbar-search__toggle"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
          >
            <FiSearch size={20} />
          </button>
          <input
            type="search"
            className="navbar-search__input input"
            placeholder="Search…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search"
          />
        </div>

        <button
          type="button"
          className="btn btn--ghost navbar__theme-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? (
            <>
              <FiMoon className="navbar__theme-icon" aria-hidden /> Dark
            </>
          ) : (
            <>
              <FiSun className="navbar__theme-icon" aria-hidden /> Light
            </>
          )}
        </button>

        <div className="navbar-user" title={user?.email}>
          <FiUser className="navbar-user__icon" aria-hidden />
          <span className="navbar-user__name">{user?.name}</span>
        </div>

        <button
          type="button"
          className="btn btn--danger navbar__logout"
          onClick={logout}
        >
          <FiLogOut aria-hidden />
          <span className="navbar__logout-text">Logout</span>
        </button>
      </div>
    </header>
  )
}
