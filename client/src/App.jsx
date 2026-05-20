import { useState } from 'react'

const sampleHtml = '<strong>Test payload:</strong> <em>modal content rendered as HTML</em>'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [altOpen, setAltOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')

  return (
    <div className="page">
      <main className="hero">
        <p className="eyebrow">Security test surface</p>
        <h1>Modal demos for your checker.</h1>
        <p className="subtitle">Click a button to open a compact dialog with a deliberate HTML render path.</p>
        <div style={{ display: 'flex', gap: 12, marginTop: 18 }}>
          <button type="button" onClick={() => setIsOpen(true)}>
            Open test modal
          </button>
          <button type="button" onClick={() => setAltOpen(true)}>
            Open alternate test
          </button>
        </div>
      </main>

      {/* First modal: simple HTML payload sink */}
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

      {/* Alternate modal: input-based sink (safe + unsafe rendering) */}
      {altOpen ? (
        <div className="backdrop" role="presentation" onClick={() => setAltOpen(false)}>
          <section className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <p className="eyebrow">Alternate dialog</p>
            <h2>Input render sink</h2>
            <p className="subtitle">Type something below then inspect the two render paths.</p>

            <label style={{ display: 'block', marginTop: 12 }}>
              <span style={{ display: 'block', marginBottom: 6 }}>Payload</span>
              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type HTML or text here"
                style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: '1px solid #ddd' }}
              />
            </label>

            <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
              <div>
                <strong>Safe render (text):</strong>
                <pre style={{ whiteSpace: 'pre-wrap', background: '#fafafa', padding: 10, borderRadius: 8 }}>{inputValue}</pre>
              </div>

              <div>
                <strong>Unsafe render (innerHTML):</strong>
                <div className="payload unsafe" dangerouslySetInnerHTML={{ __html: inputValue || '<em>(empty)</em>' }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, marginTop: 18 }}>
              <button type="button" onClick={() => setAltOpen(false)}>
                Close
              </button>
              <button type="button" className="secondary" onClick={() => { setInputValue(''); }}>
                Clear
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  )
}
