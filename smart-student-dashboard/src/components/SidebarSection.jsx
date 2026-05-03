import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'

/**
 * Collapsible sidebar block (Bitrix-style section).
 */
export function SidebarSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="sidebar-section">
      <button
        type="button"
        className="sidebar-section__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="sidebar-section__title">{title}</span>
        <FiChevronDown
          className={`sidebar-section__chevron${open ? ' sidebar-section__chevron--open' : ''}`}
          aria-hidden
        />
      </button>
      {open && <div className="sidebar-section__items">{children}</div>}
    </div>
  )
}
