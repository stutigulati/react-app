import { FiFileText, FiDownload, FiMoreVertical, FiFolder } from 'react-icons/fi'

const DEMO_DOCS = [
  { id: 1, name: 'Syllabus — Intro to React.pdf', size: '240 KB', updated: 'Today' },
  { id: 2, name: 'Lab Report — Hooks.docx', size: '88 KB', updated: 'Yesterday' },
  { id: 3, name: 'Notes — Routing & Auth.md', size: '12 KB', updated: 'May 1' },
  { id: 4, name: 'Group Project Brief.pdf', size: '1.2 MB', updated: 'Apr 28' },
]

export function Documents() {
  return (
    <div className="page">
      <div className="page-header card page-header--inline">
        <div className="page-header__icon-wrap">
          <FiFolder className="page-header__icon" aria-hidden />
        </div>
        <div>
          <h1>Documents</h1>
        </div>
      </div>

      <ul className="documents-list">
        {DEMO_DOCS.map((doc) => (
          <li key={doc.id} className="card document-row">
            <div className="document-row__main">
              <FiFileText className="document-row__icon" aria-hidden />
              <div>
                <div className="document-row__name">{doc.name}</div>
                <div className="document-row__meta">
                  {doc.size} · Updated {doc.updated}
                </div>
              </div>
            </div>
            <div className="document-row__actions">
              <button type="button" className="btn btn--ghost btn--small" disabled>
                <FiDownload aria-hidden /> Download
              </button>
              <button
                type="button"
                className="btn btn--icon btn--ghost"
                aria-label="More"
                disabled
              >
                <FiMoreVertical />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
