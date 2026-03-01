import { useState, useRef, useEffect } from 'react'
import styles from './ChatPanel.module.css'
import { sendChatMessage } from '../api/chat.js'

// Demo suggested questions
const SUGGESTIONS = [
  'Ποιες είναι οι προϋποθέσεις αποδοχής αίτησης αναίρεσης;',
  'Πώς υπολογίζεται η αποζημίωση λόγω αδικοπραξίας;',
  'Τι ορίζει η αρχή ne bis in idem;',
]

let msgIdCounter = 0
const newId = () => `msg-${++msgIdCounter}`

export default function ChatPanel({ pendingHighlight, onHighlightConsumed }) {
  const [messages, setMessages] = useState([
    {
      id: newId(),
      role: 'assistant',
      text: 'Καλημέρα. Είμαι ο νομικός σας βοηθός. Μπορείτε να με ρωτήσετε για δικαστικές αποφάσεις, νομολογία ή να επισημάνετε κείμενο από τις αποφάσεις και να ζητήσετε περαιτέρω ανάλυση.',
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

    // Placeholder while waiting
    const placeholderId = newId()
    setMessages(prev => [...prev, {
      id: placeholderId, role: 'assistant', text: '', time: now(), typing: true
    }])

    try {
      const { reply } = await sendChatMessage(trimmed, [])

      setMessages(prev => prev.map(m =>
        m.id === placeholderId ? { ...m, text: reply, typing: false } : m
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
      </div>

      {/* Messages */}
      <div className={styles.messages}>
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
                  <span className={styles.msgTime}>{msg.time}</span>
                </>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions (only when few messages) */}
      {messages.length <= 2 && (
        <div className={styles.suggestions}>
          {SUGGESTIONS.map((s, i) => (
            <button key={i} className={styles.suggestion} onClick={() => send(s)}>
              {s}
            </button>
          ))}
        </div>
      )}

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
            placeholder="Γράψτε ερώτηση ή επισημάνετε κείμενο από απόφαση…"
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
    </div>
  )
}

function now() {
  return new Date().toLocaleTimeString('el-GR', { hour: '2-digit', minute: '2-digit' })
}
