import { useState, useMemo } from 'react'
import { FiChevronLeft, FiChevronRight, FiCalendar } from 'react-icons/fi'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function startCalendarGrid(year, monthIndex) {
  const first = new Date(year, monthIndex, 1)
  const startPad = first.getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < startPad; i += 1) cells.push(null)
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

export function Calendar() {
  const today = new Date()
  const [cursor, setCursor] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  )

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const label = cursor.toLocaleString('default', { month: 'long', year: 'numeric' })

  const grid = useMemo(() => startCalendarGrid(year, month), [year, month])

  function prevMonth() {
    setCursor(new Date(year, month - 1, 1))
  }

  function nextMonth() {
    setCursor(new Date(year, month + 1, 1))
  }

  const isToday = (day) =>
    day &&
    today.getDate() === day &&
    today.getMonth() === month &&
    today.getFullYear() === year

  return (
    <div className="page">
      <div className="page-header card page-header--inline">
        <div className="page-header__icon-wrap">
          <FiCalendar className="page-header__icon" aria-hidden />
        </div>
        <div>
          <h1>Calendar</h1>
        </div>
      </div>

      <div className="card calendar-card">
        <div className="calendar-toolbar">
          <button
            type="button"
            className="btn btn--ghost btn--icon"
            onClick={prevMonth}
            aria-label="Previous month"
          >
            <FiChevronLeft size={22} />
          </button>
          <h2 className="calendar-toolbar__title">{label}</h2>
          <button
            type="button"
            className="btn btn--ghost btn--icon"
            onClick={nextMonth}
            aria-label="Next month"
          >
            <FiChevronRight size={22} />
          </button>
        </div>

        <div className="calendar-grid" role="grid" aria-label="Month">
          {WEEKDAYS.map((d) => (
            <div key={d} className="calendar-grid__head" role="columnheader">
              {d}
            </div>
          ))}
          {grid.map((day, i) => (
            <div
              key={`${month}-${i}`}
              className={`calendar-cell${day ? '' : ' calendar-cell--empty'}${isToday(day) ? ' calendar-cell--today' : ''}`}
              role="gridcell"
            >
              {day != null ? <span className="calendar-cell__num">{day}</span> : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
