import { NavLink } from 'react-router-dom'
import { SidebarSection } from './SidebarSection'
import {
  FiLayout,
  FiCheckSquare,
  FiFileText,
  FiCloud,
  FiMessageCircle,
  FiRss,
  FiUsers,
  FiCalendar,
  FiFolder,
  FiColumns,
  FiHardDrive,
  FiMail,
  FiBriefcase,
  FiX,
} from 'react-icons/fi'

const navItemClass = ({ isActive }) =>
  `sidebar-link${isActive ? ' sidebar-link--active' : ''}`

function SidebarLink({ to, icon: Icon, label, onNavigate }) {
  return (
    <NavLink
      to={to}
      className={navItemClass}
      onClick={onNavigate}
      end={to === '/dashboard'}
    >
      <Icon className="sidebar-link__icon" aria-hidden />
      <span className="sidebar-link__label">{label}</span>
    </NavLink>
  )
}

export function Sidebar({ mobileOpen, onMobileClose }) {
  const closeIfMobile = () => {
    if (window.matchMedia('(max-width: 959px)').matches) {
      onMobileClose()
    }
  }

  return (
    <>
      <button
        type="button"
        className={`sidebar-backdrop${mobileOpen ? ' sidebar-backdrop--visible' : ''}`}
        aria-label="Close menu"
        onClick={onMobileClose}
      />
      <aside
        className={`sidebar${mobileOpen ? ' sidebar--open' : ''}`}
        aria-label="Workspace navigation"
      >
        <div className="sidebar__inner">
          <div className="sidebar__mobile-head">
            <span className="sidebar__mobile-title">Menu</span>
            <button
              type="button"
              className="btn btn--icon sidebar__close"
              onClick={onMobileClose}
              aria-label="Close sidebar"
            >
              <FiX size={20} />
            </button>
          </div>

          <nav className="sidebar__nav">
            <SidebarSection title="Main" defaultOpen>
              <SidebarLink
                to="/dashboard"
                icon={FiLayout}
                label="Dashboard"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/tasks"
                icon={FiCheckSquare}
                label="Tasks"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/notes"
                icon={FiFileText}
                label="Notes"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/api"
                icon={FiCloud}
                label="API Data"
                onNavigate={closeIfMobile}
              />
            </SidebarSection>

            <SidebarSection title="Collaboration" defaultOpen>
              <SidebarLink
                to="/messenger"
                icon={FiMessageCircle}
                label="Messenger"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/feed"
                icon={FiRss}
                label="Feed"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/collabs"
                icon={FiUsers}
                label="Collabs"
                onNavigate={closeIfMobile}
              />
            </SidebarSection>

            <SidebarSection title="Productivity" defaultOpen>
              <SidebarLink
                to="/calendar"
                icon={FiCalendar}
                label="Calendar"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/documents"
                icon={FiFolder}
                label="Documents"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/boards"
                icon={FiColumns}
                label="Boards"
                onNavigate={closeIfMobile}
              />
            </SidebarSection>

            <SidebarSection title="Tools" defaultOpen>
              <SidebarLink
                to="/drive"
                icon={FiHardDrive}
                label="Drive"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/webmail"
                icon={FiMail}
                label="Webmail"
                onNavigate={closeIfMobile}
              />
              <SidebarLink
                to="/workgroups"
                icon={FiBriefcase}
                label="Workgroups"
                onNavigate={closeIfMobile}
              />
            </SidebarSection>
          </nav>
        </div>
      </aside>
    </>
  )
}
