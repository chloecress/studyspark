import { useRef, useState } from 'react'
import { usabilityNote } from '../data/notes'

export default function NoteViewerScreen({ note, onBack }) {
  const [pdfUrl, setPdfUrl] = useState(null)
  const [pdfName, setPdfName] = useState(null)
  const fileInputRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.type !== 'application/pdf') {
      alert('Please choose a PDF file.')
      return
    }
    // Revoke previous object URL to free memory
    if (pdfUrl) URL.revokeObjectURL(pdfUrl)
    const url = URL.createObjectURL(file)
    setPdfUrl(url)
    setPdfName(file.name)
    // Reset so the same file can be re-picked later
    e.target.value = ''
  }

  const clearPdf = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl)
    setPdfUrl(null)
    setPdfName(null)
  }

  return (
    <>
      <div className="card" style={{ textAlign: 'center' }}>
        <span className="label">Note</span>
        <div className="value-sm">{note?.title ?? usabilityNote.title}</div>
      </div>

      {/* PDF toolbar */}
      <div className="pdf-toolbar">
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          onChange={handleFile}
          style={{ display: 'none' }}
        />
        {!pdfUrl ? (
          <button
            className="btn-primary"
            style={{ padding: '12px 16px' }}
            onClick={() => fileInputRef.current?.click()}
          >
            📎 Import PDF
          </button>
        ) : (
          <div className="pdf-active-row">
            <span className="badge purple" title={pdfName}>
              📄 {pdfName}
            </span>
            <button className="icon-btn" onClick={clearPdf} aria-label="Remove PDF">
              ✕
            </button>
          </div>
        )}
      </div>

      {/* PDF preview or note body */}
      {pdfUrl ? (
        <div className="pdf-frame">
          <iframe src={pdfUrl} title="PDF preview" />
        </div>
      ) : (
        <div className="card note-body">
          {usabilityNote.sections.map((sec, i) => (
            <div key={i}>
              <h2>{sec.heading}</h2>
              {sec.body && <p>{sec.body}</p>}
              {sec.bullets && (
                <ul>
                  {sec.bullets.map((b, j) => (
                    <li key={j} dangerouslySetInnerHTML={{ __html: b }} />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      <button className="btn-primary" onClick={onBack} style={{ marginTop: 12 }}>
        ← Back to Notes
      </button>
    </>
  )
}