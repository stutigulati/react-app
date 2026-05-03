import { FiPlus, FiColumns } from 'react-icons/fi'

const COLUMNS = [
  {
    id: 'todo',
    title: 'To do',
    cards: ['Read syllabus', 'Sketch wireframes', 'Email advisor'],
  },
  {
    id: 'doing',
    title: 'In progress',
    cards: ['Dashboard layout', 'Routing'],
  },
  {
    id: 'done',
    title: 'Done',
    cards: ['Kickoff notes', 'API integration'],
  },
]

export function Boards() {
  return (
    <div className="page">
      <div className="page-header card page-header--inline">
        <div className="page-header__icon-wrap">
          <FiColumns className="page-header__icon" aria-hidden />
        </div>
        <div>
          <h1>Boards</h1>
        </div>
      </div>

      <div className="boards-kanban">
        {COLUMNS.map((col) => (
          <section key={col.id} className="card board-column">
            <div className="board-column__head">
              <h2 className="board-column__title">{col.title}</h2>
              <span className="board-column__count">{col.cards.length}</span>
            </div>
            <ul className="board-column__list">
              {col.cards.map((text) => (
                <li key={text} className="board-card">
                  {text}
                </li>
              ))}
            </ul>
            <button type="button" className="btn btn--ghost btn--small board-column__add" disabled>
              <FiPlus aria-hidden /> Add card
            </button>
          </section>
        ))}
      </div>
    </div>
  )
}
