import { useState, useRef, useEffect } from 'react'
import styles from './ChatPanel.module.css'
import { sendChatMessage, chatWithSQL, findByCategories, findBySimilarity } from '../api/chat.js'

// ── Constants ──────────────────────────────────────────────────────────────

const SUGGESTIONS = [
  'Αποφάσεις του 2024 όπου έγινε δεκτή η αναίρεση',
  'Αποφάσεις εργατικών διαφορών όπου δικαιώθηκε ο εργαζόμενος',
  'Αποφάσεις για αδικοπραξία με επιδίκαση αποζημίωσης',
  'Αποφάσεις Αρείου Πάγου από το 2022 έως το 2024',
  'Αποφάσεις διαφορών από συμβάσεις έργου τελευταίων 3 ετών',
]

const TABS = [
  { id: 'query',      label: 'Query Decisions',  description: 'Ask questions about judicial decisions in natural language — filter by date, outcome, parties, legal area, and more' },
  { id: 'categories', label: 'Find by Category Match', description: 'Describe your case — the AI classifies it and finds decisions with matching legal categories' },
  { id: 'similarity', label: 'Find by Similarity', description: 'Describe your case and find semantically similar decisions' },
]

let msgIdCounter = 0
const newId = () => `msg-${++msgIdCounter}`

// ── MatchCard ──────────────────────────────────────────────────────────────

function MatchCard({ match, mode }) {
  return (
    <div className={styles.matchCard}>
      <div className={styles.matchCardHeader}>
        <span className={styles.matchCardTitle}>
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

      <div className={styles.matchCardMeta}>
        {match.court      && <span><span className={styles.metaLabel}>Court:</span> {match.court}</span>}
        {match.case_number && <span><span className={styles.metaLabel}>Case:</span> {match.case_number}</span>}
        {match.case_type  && <span><span className={styles.metaLabel}>Type:</span> {match.case_type}</span>}
        {match.outcome    && <span><span className={styles.metaLabel}>Outcome:</span> {match.outcome}</span>}
        {match.plaintiff  && <span><span className={styles.metaLabel}>Plaintiff:</span> {match.plaintiff}</span>}
        {match.defendant  && <span><span className={styles.metaLabel}>Defendant:</span> {match.defendant}</span>}
      </div>

      {mode === 'categories' && match.matched_categories?.length > 0 && (
        <div className={styles.categoryTags}>
          {match.matched_categories.map(cat => (
            <span key={cat} className={styles.categoryTag}>{cat}</span>
          ))}
        </div>
      )}
    </div>
  )
}

// ── SummarySearchPanel ─────────────────────────────────────────────────────

function SummarySearchPanel({ mode, onResults }) {
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [resultCount, setResultCount] = useState(null)
  const [error, setError] = useState(null)

  async function search() {
    if (!summary.trim() || loading) return
    setLoading(true)
    setError(null)
    setResultCount(null)
    try {
      const data = mode === 'categories'
        ? await findByCategories(summary)
        : await findBySimilarity(summary)
      if (mode === 'categories') {
        data.sort((a, b) => (b.matched_categories?.length ?? 0) - (a.matched_categories?.length ?? 0))
      }
      setResultCount(data.length)
      onResults?.({ type: mode, matches: data })
    } catch {
      setError('Search failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      search()
    }
  }

  const placeholder = mode === 'categories'
    ? 'Describe the legal situation of your case — the AI will classify it and find decisions with matching legal categories...'
    : 'Describe the facts and context of your case — the AI will embed it and find the most semantically similar decisions...'

  return (
    <div className={styles.summaryPanel}>
      <div className={styles.summaryInputWrap}>
        <textarea
          value={summary}
          onChange={e => setSummary(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          rows={5}
          className={styles.summaryTextarea}
        />
        <div className={styles.summaryActions}>
          <span className={styles.inputHint}>Ctrl+Enter to search</span>
          <button
            onClick={search}
            disabled={!summary.trim() || loading}
            className={styles.searchBtn}
          >
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
      </div>

      {error && <p className={styles.searchError}>{error}</p>}

      {resultCount !== null && (
        <p className={styles.resultsHint}>
          {resultCount === 0
            ? 'No matching decisions found.'
            : `${resultCount} result${resultCount !== 1 ? 's' : ''} — displayed in the main panel →`}
        </p>
      )}
    </div>
  )
}

// ── Main ChatPanel ─────────────────────────────────────────────────────────

export default function ChatPanel({ pendingHighlight, onHighlightConsumed, onResults, onClose }) {
  const [activeTab, setActiveTab] = useState('query')
  const [messages, setMessages] = useState([
    {
      id: newId(),
      role: 'assistant',
      text: 'Καλημέρα. Ρωτήστε με οτιδήποτε αφορά τις δικαστικές αποφάσεις — φιλτράρετε ανά ημερομηνία, αποτέλεσμα, διάδικο ή νομικό αντικείμενο, ή επισημάνετε κείμενο από μια απόφαση για περαιτέρω ανάλυση.',
      time: now(),
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Incoming highlighted text from decisions panel
  useEffect(() => {
    if (!pendingHighlight) return
    const question = `Σχετικά με το εξής απόσπασμα από δικαστική απόφαση:\n\n"${pendingHighlight}"\n\nΠαρακαλώ αναλύστε το νομικό πλαίσιο και τη σημασία του.`
    setInput(question)
    setActiveTab('query')
    inputRef.current?.focus()
    onHighlightConsumed?.()
  }, [pendingHighlight])

  const send = async (text) => {
    const trimmed = (text || input).trim()
    if (!trimmed || loading) return
    setInput('')

    const userMsg = { id: newId(), role: 'user', text: trimmed, time: now() }
    setMessages(prev => [...prev, userMsg])
    setLoading(true)

    const placeholderId = newId()
    setMessages(prev => [...prev, {
      id: placeholderId, role: 'assistant', text: '', time: now(), typing: true
    }])

    try {
      const history = messages.map(m => ({ role: m.role, content: m.text }))
      const res = await chatWithSQL(trimmed, history)
      onResults?.({ type: 'sql', results: res.results ?? [], answer: res.answer, sql: res.sql })
      setMessages(prev => prev.map(m =>
        m.id === placeholderId
          ? { ...m, text: res.answer, hasResults: (res.results?.length ?? 0) > 0, typing: false }
          : m
      ))
    } catch (err) {
      const errText = err.message?.startsWith('HTTP')
        ? `Σφάλμα διακομιστή (${err.message}). Παρακαλώ δοκιμάστε ξανά.`
        : 'Δεν ήταν δυνατή η σύνδεση με τον διακομιστή. Ελέγξτε τη σύνδεσή σας.'
      setMessages(prev => prev.map(m =>
        m.id === placeholderId
          ? { ...m, text: errText, typing: false, error: true }
          : m
      ))
    } finally {
      setLoading(false)
    }
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div className={styles.panel}>
      {/* Panel header */}
      <div className={styles.panelHeader}>
        <div className={styles.panelTitle}>
          <div className={styles.onlineDot} />
          <span>Νομικός Βοηθός ΤΝ</span>
        </div>
        <div className={styles.panelHeaderActions}>
          {activeTab === 'query' && (
            <button
              className={styles.clearChat}
              onClick={() => setMessages(prev => [prev[0]])}
              title="Εκκαθάριση συνομιλίας"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6"/><path d="M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            </button>
          )}
          <button className={styles.closeBtn} onClick={onClose} title="Κλείσιμο">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabBar}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab description */}
      <p className={styles.tabDescription}>
        {TABS.find(t => t.id === activeTab)?.description}
      </p>

      {/* Query tab */}
      {activeTab === 'query' && (
        <>
          <div className={styles.messages}>
            {messages.length <= 1 && (
              <div className={styles.suggestions}>
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} className={styles.suggestion} onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map(msg => (
              <div
                key={msg.id}
                className={`${styles.msg} ${styles[msg.role]} ${msg.error ? styles.errorMsg : ''} fade-in`}
              >
                {msg.role === 'assistant' && (
                  <div className={styles.msgAvatar}>⚖</div>
                )}
                <div className={styles.msgBubble}>
                  {msg.typing ? (
                    <span className={styles.typingDots}>
                      <span/><span/><span/>
                    </span>
                  ) : (
                    <>
                      <p className={styles.msgText}>{msg.text}</p>

                      {msg.hasResults && (
                        <p className={styles.resultsHint}>Results displayed in the main panel →</p>
                      )}

                      <span className={styles.msgTime}>{msg.time}</span>
                    </>
                  )}
                </div>
              </div>
            ))}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className={styles.inputArea}>
            {pendingHighlight && (
              <div className={styles.highlightBanner}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                Επισημασμένο κείμενο φορτώθηκε
              </div>
            )}
            <div className={styles.inputRow}>
              <textarea
                ref={inputRef}
                className={styles.input}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Γράψτε ερώτηση ή επισημάνετε κείμενο από απόφαση… (Enter για αποστολή)"
                rows={2}
                disabled={loading}
              />
              <button
                className={styles.sendBtn}
                onClick={() => send()}
                disabled={!input.trim() || loading}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
            <p className={styles.inputHint}>Enter για αποστολή · Shift+Enter για νέα γραμμή</p>
          </div>
        </>
      )}

      {/* Find by categories tab */}
      {activeTab === 'categories' && <SummarySearchPanel mode="categories" onResults={onResults} />}

      {/* Find by similarity tab */}
      {activeTab === 'similarity' && <SummarySearchPanel mode="similarity" onResults={onResults} />}
    </div>
  )
}

function now() {
  return new Date().toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' })
}
