import { useState } from 'react'

const sampleHtml = '<strong>Test payload:</strong> <em>modal content rendered as HTML</em>'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="page">
      <main className="hero">
        <p className="eyebrow">Security test surface</p>
        <h1>Modal demo for your checker.</h1>
        <p className="subtitle">Click the button to open a compact dialog with a deliberate HTML render path.</p>
        <button type="button" onClick={() => setIsOpen(true)}>
          Open test modal
        </button>
      </main>

      {isOpen ? (
        <div className="backdrop" role="presentation" onClick={() => setIsOpen(false)}>
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="eyebrow">Prototype dialog</p>
            <h2 id="modal-title">Focused test payload</h2>
            <p className="subtitle">This modal is intentionally small and repeatable for automated checks.</p>
            <div className="payload" dangerouslySetInnerHTML={{ __html: sampleHtml }} />
            <button type="button" className="secondary" onClick={() => setIsOpen(false)}>
              Close
            </button>
          </section>
        </div>
      ) : null}
    </div>
  )
}
