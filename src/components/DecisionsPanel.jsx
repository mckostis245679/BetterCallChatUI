import { useState, useRef, useCallback, useEffect } from 'react'
import styles from './DecisionsPanel.module.css'
import { fetchDecisions, fetchDecisionById } from '../api/decisions.js'

// ── helpers ────────────────────────────────────────────────────────────────

function normalizeItems(chatResults) {
  if (!chatResults) return []
  return chatResults.type === 'sql'
    ? (chatResults.results ?? [])
    : (chatResults.matches ?? [])
}

// ── Main component ─────────────────────────────────────────────────────────

export default function DecisionsPanel({ onHighlight, chatResults, onClearResults }) {
  // ── regular decisions list ──
  const [decisions, setDecisions]   = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const [query, setQuery]           = useState('')
  const [selectedId, setSelectedId] = useState(null)

  // ── regular viewer (full fetch on select) ──
  const [selectedDecision, setSelectedDecision] = useState(null)
  const [selectedLoading, setSelectedLoading]   = useState(false)
  const selectedToken = useRef(0)

  // ── result-mode viewer ──
  const [resultIdx, setResultIdx]         = useState(null)
  const [resultViewer, setResultViewer]   = useState(null) // { decision, loading }
  const resultToken = useRef(0)

  // ── shared viewer state ──
  const [activeViewerTab, setActiveViewerTab] = useState('metadata')
  const [popup, setPopup]         = useState(null)
  const [highlights, setHighlights] = useState([])
  const bodyRef = useRef(null)

  // Load regular decisions (debounced on query change)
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
        .catch(err => { if (!cancelled) setError(err.message) })
        .finally(() => { if (!cancelled) setLoading(false) })
    }, query ? 350 : 0)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [query])

  // Fetch full decision whenever selectedId changes (regular mode)
  useEffect(() => {
    if (!selectedId) { setSelectedDecision(null); return }
    const token = ++selectedToken.current
    setSelectedLoading(true)
    setSelectedDecision(null)
    fetchDecisionById(selectedId)
      .then(full => {
        if (selectedToken.current !== token) return
        setSelectedDecision(full ?? decisions.find(d => d.id === selectedId) ?? null)
      })
      .catch(() => {
        if (selectedToken.current !== token) return
        setSelectedDecision(decisions.find(d => d.id === selectedId) ?? null)
      })
      .finally(() => { if (selectedToken.current === token) setSelectedLoading(false) })
  }, [selectedId])

  // When chatResults arrive, auto-select first item
  useEffect(() => {
    if (!chatResults) {
      setResultIdx(null)
      setResultViewer(null)
      return
    }
    const items = normalizeItems(chatResults)
    if (items.length > 0) loadResultItem(0, items[0])
    else { setResultIdx(null); setResultViewer(null) }
  }, [chatResults])

  async function loadResultItem(idx, item) {
    const token = ++resultToken.current
    setResultIdx(idx)
    setResultViewer({ decision: null, loading: true })
    setHighlights([])
    setPopup(null)
    setActiveViewerTab('metadata')

    try {
      if (item.id) {
        const full = await fetchDecisionById(item.id)
        if (resultToken.current !== token) return
        if (full) { setResultViewer({ decision: full, loading: false }); return }
      }
    } catch { /* fall through to metadata view */ }

    if (resultToken.current !== token) return
    setResultViewer({ decision: item, loading: false })
  }

  // ── derived ──
  const inResultsMode  = !!chatResults
  const resultItems    = normalizeItems(chatResults)
  const viewerDecision = inResultsMode ? resultViewer?.decision : selectedDecision
  const viewerLoading  = inResultsMode ? (resultViewer?.loading ?? false) : selectedLoading

  // Reset tab when selected decision changes
  useEffect(() => {
    setActiveViewerTab('metadata')
  }, [viewerDecision?.id])

  // ── selection popup handlers ──
  const handleMouseUp = useCallback(() => {
    const sel = window.getSelection()
    if (!sel || sel.isCollapsed) { setPopup(null); return }
    const text = sel.toString().trim()
    if (text.length < 10) { setPopup(null); return }
    const range = sel.getRangeAt(0)
    const rect  = range.getBoundingClientRect()
    const containerRect = bodyRef.current?.getBoundingClientRect()
    if (!containerRect) return
    setPopup({
      text,
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top  - containerRect.top  - 8,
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

  // ── render ──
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

        {/* ── Sidebar ── */}
        <div className={styles.sidebar}>
          {inResultsMode ? (
            // Results mode: show matched/queried decisions
            <>
              <div className={styles.resultsHeader}>
                <button className={styles.backBtn} onClick={onClearResults}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6"/>
                  </svg>
                  Back
                </button>
                <span className={styles.resultsLabel}>
                  {chatResults.type === 'sql' ? 'Query Results'
                    : chatResults.type === 'categories' ? 'Category Matches'
                    : 'Similar Decisions'}
                </span>
                <span className={styles.resultsBadge}>{resultItems.length}</span>
              </div>

              {resultItems.length === 0 && (
                <p className={styles.sidebarEmpty}>No results found.</p>
              )}

              {resultItems.map((item, idx) => (
                <ResultItem
                  key={item.id ?? idx}
                  item={item}
                  mode={chatResults.type}
                  active={resultIdx === idx}
                  onClick={() => loadResultItem(idx, item)}
                />
              ))}
            </>
          ) : (
            // Normal mode: full decisions list with search
            <>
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
                  <p className={styles.sidebarLabel}>Αποτελέσματα ({decisions.length})</p>
                  {decisions.length === 0 && (
                    <p className={styles.sidebarEmpty}>Δεν βρέθηκαν αποφάσεις</p>
                  )}
                  {decisions.map(d => (
                    <button
                      key={d.id}
                      className={`${styles.decisionCard} ${selectedId === d.id ? styles.active : ''}`}
                      onClick={() => { setSelectedId(d.id); setPopup(null); setHighlights([]) }}
                    >
                      {d.court && <div className={styles.cardCourt}>{d.court}</div>}
                      <div className={styles.cardNumber}>{d.case_number ?? d.number ?? d.source_filename ?? `#${d.id}`}</div>
                      {(d.case_type ?? d.subject) && <div className={styles.cardSubject}>{d.case_type ?? d.subject}</div>}
                      {(d.decision_date ?? d.date) && <div className={styles.cardDate}>{d.decision_date ?? d.date}</div>}
                      {(d.summary ?? d.excerpt) && <p className={styles.cardExcerpt}>{d.summary ?? d.excerpt}</p>}
                    </button>
                  ))}
                </>
              )}
            </>
          )}
        </div>

        {/* ── Viewer ── */}
        <div className={styles.viewer}>
          {viewerLoading ? (
            <div className={styles.viewerLoading}>
              <span className={styles.sidebarSpinner} />
              <span>Loading…</span>
            </div>
          ) : viewerDecision ? (
            <>
              {/* Header */}
              <div className={styles.docMeta}>
                <div className={styles.metaMain}>
                  <h2 className={styles.docTitle}>
                    {viewerDecision.case_number ?? viewerDecision.number ?? viewerDecision.source_filename ?? 'Decision'}
                  </h2>
                  {viewerDecision.source_filename && (viewerDecision.case_number ?? viewerDecision.number) && (
                    <p className={styles.docSourceFile}>{viewerDecision.source_filename}</p>
                  )}
                  <p className={styles.docCourt}>
                    {viewerDecision.court}
                    {(viewerDecision.decision_date ?? viewerDecision.date) ? ` · ${viewerDecision.decision_date ?? viewerDecision.date}` : ''}
                  </p>
                </div>
              </div>

              {/* Extraction error banner */}
              {viewerDecision.processing_status === 'failed' && viewerDecision.extraction_error && (
                <div className={styles.errorBanner}>
                  <strong>Extraction failed:</strong> {viewerDecision.extraction_error}
                </div>
              )}

              {/* Tab bar */}
              <div className={styles.viewerTabBar}>
                {[
                  { key: 'metadata',   label: 'Metadata' },
                  { key: 'categories', label: `Categories (${viewerDecision.categories?.length ?? 0})` },
                  { key: 'arguments',  label: `Arguments (${viewerDecision.arguments?.length ?? 0})` },
                  { key: 'legal_refs', label: `Legal Refs (${viewerDecision.legal_refs?.length ?? 0})` },
                  { key: 'summary',    label: 'Summary' },
                  { key: 'full_text',  label: 'Full Text' },
                ].map(tab => (
                  <button
                    key={tab.key}
                    className={`${styles.viewerTab} ${activeViewerTab === tab.key ? styles.viewerTabActive : ''}`}
                    onClick={() => setActiveViewerTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className={styles.tabContent}>

                {activeViewerTab === 'metadata' && (
                  <dl className={styles.metaGrid}>
                    {[
                      ['Case Number',    viewerDecision.case_number ?? viewerDecision.number],
                      ['Case Type',      viewerDecision.case_type ?? viewerDecision.subject],
                      ['Court',          viewerDecision.court],
                      ['Judge',          viewerDecision.judge],
                      ['Plaintiff',      viewerDecision.plaintiff],
                      ['Defendant',      viewerDecision.defendant],
                      ['Decision Date',  viewerDecision.decision_date ?? viewerDecision.date],
                      ['Monetary Award', viewerDecision.monetary_award != null ? String(viewerDecision.monetary_award) : null],
                      ['Appeal Of',      viewerDecision.appeal_of],
                      ['Outcome',        viewerDecision.outcome],
                      ['OCR',            viewerDecision.is_ocr != null ? (viewerDecision.is_ocr ? 'Yes (image PDF)' : 'No (text PDF)') : null],
                      ['Status',         viewerDecision.processing_status],
                      ['File',           viewerDecision.source_filename],
                      ['Uploaded',       viewerDecision.created_at ? new Date(viewerDecision.created_at).toLocaleString() : null],
                    ].filter(([, v]) => v != null && v !== '').map(([label, value]) => (
                      <div key={label} className={styles.metaField}>
                        <dt className={styles.metaFieldLabel}>{label}</dt>
                        <dd className={styles.metaFieldValue}>{value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                {activeViewerTab === 'categories' && (
                  <div className={styles.categoriesList}>
                    {(viewerDecision.categories?.length ?? 0) === 0 ? (
                      <p className={styles.emptyState}>No categories assigned.</p>
                    ) : (
                      viewerDecision.categories.map(cat => (
                        <div key={cat.id} className={styles.categoryItem}>
                          <span className={styles.categoryMain}>{cat.category}</span>
                          <span className={styles.categorySep}>/</span>
                          <span className={styles.categorySub}>{cat.subcategory.replace(/_/g, ' ')}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeViewerTab === 'arguments' && (
                  <div className={styles.argumentsContent}>
                    {(viewerDecision.arguments?.length ?? 0) === 0 ? (
                      <p className={styles.emptyState}>No arguments extracted.</p>
                    ) : (
                      <>
                        <ArgSection
                          title="Plaintiff Arguments"
                          args={(viewerDecision.arguments ?? []).filter(a => a.side === 'plaintiff')}
                          side="plaintiff"
                        />
                        <ArgSection
                          title="Defendant Arguments"
                          args={(viewerDecision.arguments ?? []).filter(a => a.side === 'defendant')}
                          side="defendant"
                        />
                      </>
                    )}
                  </div>
                )}

                {activeViewerTab === 'legal_refs' && (
                  <div className={styles.legalRefsList}>
                    {(viewerDecision.legal_refs?.length ?? 0) === 0 ? (
                      <p className={styles.emptyState}>No legal references extracted.</p>
                    ) : (
                      viewerDecision.legal_refs.map(ref => (
                        <div key={ref.id} className={styles.legalRefItem}>
                          <span className={styles.legalRefDot}>•</span>
                          <span>{ref.reference}</span>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeViewerTab === 'summary' && (
                  <div className={styles.summaryContent}>
                    {viewerDecision.summary ? (
                      <p className={styles.summaryText}>{viewerDecision.summary}</p>
                    ) : (
                      <p className={styles.emptyState}>No summary available.</p>
                    )}
                  </div>
                )}

                {activeViewerTab === 'full_text' && (
                  <>
                    {highlights.length > 0 && (
                      <div className={styles.highlightsBar}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                        </svg>
                        <span>{highlights.length} επισημάνσεις</span>
                        <button className={styles.clearHighlights} onClick={() => setHighlights([])}>Εκκαθάριση</button>
                      </div>
                    )}
                    {(viewerDecision.full_text ?? viewerDecision.body) ? (
                      <div ref={bodyRef} className={styles.fullTextBody} onMouseUp={handleMouseUp}>
                        <HighlightedText
                          text={viewerDecision.full_text ?? viewerDecision.body}
                          highlights={highlights}
                        />
                        {popup && (
                          <div className={styles.selectionPopup} style={{ left: popup.x, top: popup.y }}>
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
                    ) : (
                      <p className={styles.emptyState}>Full text not available.</p>
                    )}
                  </>
                )}

              </div>
            </>
          ) : null}
        </div>

      </div>
    </div>
  )
}

// ── ResultItem (sidebar card for search results) ───────────────────────────

function ResultItem({ item, mode, active, onClick }) {
  const title = item.case_number ?? item.number ?? item.source_filename ?? `#${item.id}`
  const subject = item.case_type ?? item.subject
  const date = item.decision_date ?? item.date
  const excerpt = item.summary ?? item.excerpt
  return (
    <button
      className={`${styles.decisionCard} ${active ? styles.active : ''}`}
      onClick={onClick}
    >
      {item.court && <div className={styles.cardCourt}>{item.court}</div>}
      <div className={styles.cardNumber}>{title}</div>
      {subject  && <div className={styles.cardSubject}>{subject}</div>}
      {date     && <div className={styles.cardDate}>{date}</div>}
      {item.outcome && <div className={styles.cardDate}>{item.outcome}</div>}
      {excerpt  && <p className={styles.cardExcerpt}>{excerpt}</p>}
      {mode === 'similarity' && item.similarity != null && (
        <span className={`${styles.simBadge} ${
          item.similarity >= 80 ? styles.badgeHigh
          : item.similarity >= 50 ? styles.badgeMid
          : styles.badgeLow
        }`}>
          {item.similarity}%
        </span>
      )}
      {mode === 'categories' && item.matched_categories?.length > 0 && (
        <div className={styles.catTagsRow}>
          {item.matched_categories.slice(0, 3).map(c => (
            <span key={c} className={styles.catTag}>{c}</span>
          ))}
          {item.matched_categories.length > 3 && (
            <span className={styles.catTagMore}>+{item.matched_categories.length - 3}</span>
          )}
        </div>
      )}
    </button>
  )
}

// ── ArgSection ────────────────────────────────────────────────────────────

function ArgSection({ title, args, side }) {
  const sorted = [...args].sort((a, b) => a.position - b.position)
  return (
    <div className={`${styles.argSection} ${side === 'plaintiff' ? styles.argPlaintiff : styles.argDefendant}`}>
      <h4 className={styles.argSectionTitle}>{title}</h4>
      {sorted.length === 0 ? (
        <p className={styles.emptyState}>None extracted.</p>
      ) : (
        <ol className={styles.argList}>
          {sorted.map(arg => (
            <li key={arg.id} className={styles.argItem}>
              <span className={`${styles.argDot} ${side === 'plaintiff' ? styles.argDotP : styles.argDotD}`} />
              {arg.argument}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

// ── HighlightedText ────────────────────────────────────────────────────────

function HighlightedText({ text, highlights }) {
  if (!highlights.length) {
    return <pre className={styles.docText}>{text}</pre>
  }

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
