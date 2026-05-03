/**
 * Note card: view mode or controlled edit form.
 */
export function NoteItem({
  note,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  editTitle,
  editContent,
  onEditTitleChange,
  onEditContentChange,
}) {
  if (isEditing) {
    return (
      <article className="note-item note-item--editing">
        <input
          type="text"
          className="input"
          value={editTitle}
          onChange={(e) => onEditTitleChange(e.target.value)}
          placeholder="Title"
          aria-label="Edit note title"
        />
        <textarea
          className="input textarea"
          value={editContent}
          onChange={(e) => onEditContentChange(e.target.value)}
          placeholder="Content"
          rows={4}
          aria-label="Edit note content"
        />
        <div className="note-item__actions">
          <button type="button" className="btn btn--primary" onClick={onSaveEdit}>
            Save
          </button>
          <button type="button" className="btn btn--ghost" onClick={onCancelEdit}>
            Cancel
          </button>
        </div>
      </article>
    )
  }

  return (
    <article className="note-item">
      <h3 className="note-item__title">{note.title || '(No title)'}</h3>
      <p className="note-item__body">{note.content || '(Empty note)'}</p>
      <div className="note-item__actions">
        <button type="button" className="btn btn--secondary" onClick={onStartEdit}>
          Edit
        </button>
        <button
          type="button"
          className="btn btn--small btn--danger"
          onClick={() => onDelete(note.id)}
        >
          Delete
        </button>
      </div>
    </article>
  )
}
