import { useState, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { TaskItem } from '../components/TaskItem'

const TASKS_KEY = 'smartStudent_tasks'

function createTask(text) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    text: text.trim(),
    completed: false,
  }
}

export function Tasks() {
  const [tasks, setTasks] = useLocalStorage(TASKS_KEY, [])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all') // all | completed | pending

  const visibleTasks = useMemo(() => {
    if (filter === 'completed') return tasks.filter((t) => t.completed)
    if (filter === 'pending') return tasks.filter((t) => !t.completed)
    return tasks
  }, [tasks, filter])

  function addTask(e) {
    e.preventDefault()
    if (!input.trim()) return
    setTasks((prev) => [...prev, createTask(input)])
    setInput('')
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="page">
      <h1>Tasks</h1>
      <form onSubmit={addTask} className="task-form card">
        <input
          type="text"
          className="input"
          placeholder="New task…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="New task"
        />
        <button type="submit" className="btn btn--primary">
          Add
        </button>
      </form>

      <div className="filter-bar" role="group" aria-label="Filter tasks">
        {['all', 'pending', 'completed'].map((key) => (
          <button
            key={key}
            type="button"
            className={`btn btn--small${filter === key ? ' btn--primary' : ' btn--ghost'}`}
            onClick={() => setFilter(key)}
          >
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>

      {visibleTasks.length === 0 ? (
        <p className="page-muted">No tasks in this view.</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
