import { Link } from 'react-router-dom'
import {
  FiCheckSquare,
  FiFileText,
  FiCloud,
  FiCalendar,
} from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'

export function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p className="lead">
        Hello, <strong>{user?.name}</strong>
      </p>
      <div className="dashboard-grid">
        <Link to="/tasks" className="card dashboard-tile">
          <h2>
            <FiCheckSquare className="dashboard-tile__icon" aria-hidden /> Tasks
          </h2>
        </Link>
        <Link to="/notes" className="card dashboard-tile">
          <h2>
            <FiFileText className="dashboard-tile__icon" aria-hidden /> Notes
          </h2>
        </Link>
        <Link to="/api" className="card dashboard-tile">
          <h2>
            <FiCloud className="dashboard-tile__icon" aria-hidden /> API data
          </h2>
        </Link>
        <Link to="/calendar" className="card dashboard-tile">
          <h2>
            <FiCalendar className="dashboard-tile__icon" aria-hidden /> Calendar
          </h2>
        </Link>
      </div>
    </div>
  )
}
