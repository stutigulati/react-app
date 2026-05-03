/**
 * Single task row with complete toggle and delete.
 */
export function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item${task.completed ? ' task-item--done' : ''}`}>
      <label className="task-item__label">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        />
        <span className="task-item__text">{task.text}</span>
      </label>
      <button
        type="button"
        className="btn btn--small btn--danger"
        onClick={() => onDelete(task.id)}
      >
        Delete
      </button>
    </li>
  )
}
