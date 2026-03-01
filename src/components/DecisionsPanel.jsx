import { useState, useRef, useCallback, useEffect } from 'react'
import styles from './DecisionsPanel.module.css'
import { fetchDecisions } from '../api/decisions.js'

export default function DecisionsPanel({ onHighlight, chatResults, onClearResults }) {
  const [decisions, setDecisions]   = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const [query, setQuery]           = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [popup, setPopup]         = useState(null)
  const [highlights, setHighlights] = useState([])
  const bodyRef = useRef(null)

  // Load decisions (and re-load on query change with debounce)
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    const timer = setTimeout(() => {
      fetchDecisions(query)
        .then(data => {
          if (cancelled) return
          setDecisions(data)
          setSelectedId(prev => {
            const stillExists = data.some(d => d.id === prev)
            return stillExists ? prev : (data[0]?.id ?? null)
          })
        })
        .catch(err => {
          if (cancelled) return
          setError(err.message)
        })
        .finally(() => { if (!cancelled) setLoading(false) })
    }, query ? 350 : 0)  // debounce searches, load immediately on mount

    return () => { cancelled = true; clearTimeout(timer) }
  }, [query])

  const selected = decisions.find(d => d.id === selectedId) ?? null

  const handleMouseUp = useCallback(() => {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed) {
      setPopup(null)
      return
    }
    const text = sel.toString().trim()
    if (text.length < 10) {
      setPopup(null)
      return
    }

    // Position popup near the selection end
    const range = sel.getRangeAt(0)
    const rect = range.getBoundingClientRect()
    const containerRect = bodyRef.current?.getBoundingClientRect()

    if (!containerRect) return

    setPopup({
      text,
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top - 8,
    })
  }, [])

  const askAbout = () => {
    if (!popup) return
    setHighlights(prev => [...new Set([...prev, popup.text])])
    onHighlight?.(popup.text)
    setPopup(null)
    window.getSelection()?.removeAllRanges()
  }

  const dismissPopup = () => {
    setPopup(null)
    window.getSelection()?.removeAllRanges()
  }

  return (
    <div className={styles.panel}>
      {/* Panel header */}
      <div className={styles.panelHeader}>
        <span className={styles.panelTitle}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          Δικαστικές Αποφάσεις
        </span>
        <span className={styles.panelHint}>Επισημάνετε κείμενο για ανάλυση</span>
      </div>

      <div className={styles.content}>
        {/* Sidebar: search + decisions list */}
        <div className={styles.sidebar}>
          <div className={styles.searchBox}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              className={styles.searchInput}
              type="text"
              placeholder="Αναζήτηση αποφάσεων…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            {query && (
              <button className={styles.searchClear} onClick={() => setQuery('')}>✕</button>
            )}
          </div>

          {loading && (
            <div className={styles.sidebarState}>
              <span className={styles.sidebarSpinner} />
              <span>Φόρτωση…</span>
            </div>
          )}
          {error && (
            <div className={`${styles.sidebarState} ${styles.sidebarError}`}>
              Σφάλμα φόρτωσης: {error}
            </div>
          )}
          {!loading && !error && (
            <>
              <p className={styles.sidebarLabel}>
                Αποτελέσματα ({decisions.length})
              </p>
              {decisions.length === 0 && (
                <p className={styles.sidebarEmpty}>Δεν βρέθηκαν αποφάσεις</p>
              )}
              {decisions.map(d => (
                <button
                  key={d.id}
                  className={`${styles.decisionCard} ${selectedId === d.id ? styles.active : ''}`}
                  onClick={() => { setSelectedId(d.id); setPopup(null) }}
                >
                  <div className={styles.cardCourt}>{d.court}</div>
                  <div className={styles.cardNumber}>{d.number}</div>
                  <div className={styles.cardSubject}>{d.subject}</div>
                  <div className={styles.cardDate}>{d.date}</div>
                  <p className={styles.cardExcerpt}>{d.excerpt}</p>
                </button>
              ))}
            </>
          )}
        </div>

        {/* Main: document viewer or chat results */}
        <div className={styles.viewer}>
          {chatResults ? (
            <ChatResultsView results={chatResults} onClose={onClearResults} />
          ) : selected ? (
            <>
              {/* Decision metadata */}
              <div className={styles.docMeta}>
                <div className={styles.metaMain}>
                  <h2 className={styles.docTitle}>{selected.number}</h2>
                  <p className={styles.docCourt}>{selected.court} · {selected.date}</p>
                </div>
                <span className={styles.docSubjectBadge}>{selected.subject}</span>
              </div>

              {/* Highlights bar */}
              {highlights.length > 0 && (
                <div className={styles.highlightsBar}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                  <span>{highlights.length} επισημάνσεις</span>
                  <button className={styles.clearHighlights} onClick={() => setHighlights([])}>Εκκαθάριση</button>
                </div>
              )}

              {/* Document body */}
              <div
                ref={bodyRef}
                className={styles.docBody}
                onMouseUp={handleMouseUp}
              >
                <HighlightedText text={selected.body} highlights={highlights} />

                {/* Selection popup */}
                {popup && (
                  <div
                    className={styles.selectionPopup}
                    style={{ left: popup.x, top: popup.y }}
                  >
                    <button className={styles.askBtn} onClick={askAbout}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      </svg>
                      Ερώτηση στο Chat
                    </button>
                    <button className={styles.dismissBtn} onClick={dismissPopup}>✕</button>
                  </div>
                )}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}

// ── ChatResultsView ────────────────────────────────────────────────────────

function ChatResultsView({ results, onClose }) {
  const { type } = results

  const title = type === 'sql' ? 'Query Results'
    : type === 'categories' ? 'Category Matches'
    : 'Similar Decisions'

  const items = type === 'sql' ? (results.results ?? []) : (results.matches ?? [])

  return (
    <div className={styles.resultsView}>
      <div className={styles.resultsViewHeader}>
        <span className={styles.resultsViewTitle}>{title}</span>
        <button className={styles.resultsViewClose} onClick={onClose}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
          Back to decisions
        </button>
      </div>

      <div className={styles.resultsBody}>
        {items.length === 0 ? (
          <p className={styles.resultsEmpty}>No decisions found.</p>
        ) : (
          <>
            <p className={styles.resultsRowCount}>
              {items.length} result{items.length !== 1 ? 's' : ''}
            </p>
            <div className={styles.matchesList}>
              {items.map((m, i) => (
                <ResultMatchCard key={m.id ?? i} match={m} mode={type} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function ResultMatchCard({ match, mode }) {
  return (
    <div className={styles.resultCard}>
      <div className={styles.resultCardHeader}>
        <span className={styles.resultCardTitle}>
          {match.source_filename ?? match.case_number ?? match.id}
        </span>
        {mode === 'similarity' && match.similarity != null && (
          <span className={`${styles.similarityBadge} ${
            match.similarity >= 80 ? styles.badgeHigh
            : match.similarity >= 50 ? styles.badgeMid
            : styles.badgeLow
          }`}>
            {match.similarity}%
          </span>
        )}
      </div>
      <div className={styles.resultCardMeta}>
        {match.court       && <span><b>Court:</b> {match.court}</span>}
        {match.case_number && <span><b>Case:</b> {match.case_number}</span>}
        {match.case_type   && <span><b>Type:</b> {match.case_type}</span>}
        {match.outcome     && <span><b>Outcome:</b> {match.outcome}</span>}
        {match.plaintiff   && <span><b>Plaintiff:</b> {match.plaintiff}</span>}
        {match.defendant   && <span><b>Defendant:</b> {match.defendant}</span>}
      </div>
      {mode === 'categories' && match.matched_categories?.length > 0 && (
        <div className={styles.resultCardTags}>
          {match.matched_categories.map(cat => (
            <span key={cat} className={styles.resultCardTag}>{cat}</span>
          ))}
        </div>
      )}
    </div>
  )
}

// Renders text with highlights
function HighlightedText({ text, highlights }) {
  if (!highlights.length) {
    return <pre className={styles.docText}>{text}</pre>
  }

  // Split text by highlighted segments
  let parts = [{ text, highlighted: false }]

  highlights.forEach(h => {
    const next = []
    parts.forEach(part => {
      if (part.highlighted) { next.push(part); return }
      const idx = part.text.indexOf(h)
      if (idx === -1) { next.push(part); return }
      if (idx > 0) next.push({ text: part.text.slice(0, idx), highlighted: false })
      next.push({ text: h, highlighted: true })
      const after = part.text.slice(idx + h.length)
      if (after) next.push({ text: after, highlighted: false })
    })
    parts = next
  })

  return (
    <pre className={styles.docText}>
      {parts.map((p, i) =>
        p.highlighted
          ? <mark key={i} className={styles.highlight}>{p.text}</mark>
          : p.text
      )}
    </pre>
  )
}
