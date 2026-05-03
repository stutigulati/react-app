import { useState, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { NoteItem } from '../components/NoteItem'

const NOTES_KEY = 'smartStudent_notes'

function createNote(title, content) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    title: title.trim(),
    content: content.trim(),
  }
}

export function Notes() {
  const [notes, setNotes] = useLocalStorage(NOTES_KEY, [])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')

  const filteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return notes
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)
    )
  }, [notes, search])

  function handleAdd(e) {
    e.preventDefault()
    if (!title.trim() && !content.trim()) return
    setNotes((prev) => [...prev, createNote(title, content)])
    setTitle('')
    setContent('')
  }

  function startEdit(note) {
    setEditingId(note.id)
    setEditTitle(note.title)
    setEditContent(note.content)
  }

  function cancelEdit() {
    setEditingId(null)
    setEditTitle('')
    setEditContent('')
  }

  function saveEdit() {
    if (!editingId) return
    setNotes((prev) =>
      prev.map((n) =>
        n.id === editingId
          ? { ...n, title: editTitle.trim(), content: editContent.trim() }
          : n
      )
    )
    cancelEdit()
  }

  function deleteNote(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id))
    if (editingId === id) cancelEdit()
  }

  return (
    <div className="page">
      <h1>Notes</h1>

      <form onSubmit={handleAdd} className="card note-add-form">
        <h2 className="h3">Add a note</h2>
        <label className="label">
          Title
          <input
            type="text"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Lecture summary"
          />
        </label>
        <label className="label">
          Content
          <textarea
            className="input textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note…"
            rows={3}
          />
        </label>
        <button type="submit" className="btn btn--primary">
          Add note
        </button>
      </form>

      <label className="label search-label">
        Search notes
        <input
          type="search"
          className="input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title or content…"
        />
      </label>

      {filteredNotes.length === 0 ? (
        <p className="page-muted">No notes match your search.</p>
      ) : (
        <div className="notes-grid">
          {filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              isEditing={editingId === note.id}
              onStartEdit={() => startEdit(note)}
              onCancelEdit={cancelEdit}
              onSaveEdit={saveEdit}
              onDelete={deleteNote}
              editTitle={editTitle}
              editContent={editContent}
              onEditTitleChange={setEditTitle}
              onEditContentChange={setEditContent}
            />
          ))}
        </div>
      )}
    </div>
  )
}
