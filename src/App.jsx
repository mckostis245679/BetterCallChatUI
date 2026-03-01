import { useState, useCallback } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import FileUpload from './components/FileUpload'
import ChatPanel from './components/ChatPanel'
import DecisionsPanel from './components/DecisionsPanel'
import LandingPage from './components/LandingPage'
import styles from './App.module.css'

function Workspace() {
  const [activeTab, setActiveTab]   = useState('workspace') // 'workspace' | 'upload'
  const [chatOpen, setChatOpen]     = useState(false)
  const [uploadCount, setUploadCount] = useState(0)
  const [pendingHighlight, setPendingHighlight] = useState(null)
  const [chatResults, setChatResults] = useState(null)

  const handleJobComplete = useCallback((_jobId, files) => {
    const verdicts = files.filter(f => f.is_verdict).length
    setUploadCount(c => c + Math.max(verdicts, 1))
  }, [])

  const handleHighlight = useCallback((text) => {
    setPendingHighlight(text)
    setActiveTab('workspace')
    setChatOpen(true)
  }, [])

  const handleHighlightConsumed = useCallback(() => {
    setPendingHighlight(null)
  }, [])

  const handleResults = useCallback((results) => {
    setChatResults(results)
  }, [])

  const handleClearResults = useCallback(() => {
    setChatResults(null)
  }, [])

  return (
    <div className={styles.app}>
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        uploadCount={uploadCount}
      />

      <main className={styles.main}>
        {activeTab === 'upload' ? (
          <FileUpload onJobComplete={handleJobComplete} />
        ) : (
          <div className={styles.workspace}>
            <div className={styles.decisionsMain}>
              <DecisionsPanel
                onHighlight={handleHighlight}
                chatResults={chatResults}
                onClearResults={handleClearResults}
              />
            </div>
          </div>
        )}
      </main>

      {/* Chat overlay */}
      {chatOpen && (
        <div className={styles.chatBackdrop} onClick={() => setChatOpen(false)} />
      )}
      <div className={`${styles.chatOverlay} ${chatOpen ? styles.chatOverlayOpen : ''}`}>
        <ChatPanel
          pendingHighlight={pendingHighlight}
          onHighlightConsumed={handleHighlightConsumed}
          onResults={handleResults}
          onClose={() => setChatOpen(false)}
        />
      </div>

      {/* Floating chat button */}
      <button
        className={`${styles.chatFab} ${chatOpen ? styles.chatFabActive : ''}`}
        onClick={() => setChatOpen(v => !v)}
        title="Νομικός Βοηθός ΤΝ"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </button>

      <footer className={styles.statusBar}>
        <div className={styles.statusLeft}>
          <span className={styles.statusDot} />
          <span>Συνδεδεμένος</span>
          <span className={styles.statusSep}>·</span>
          <span>LexAI v1.0</span>
        </div>
        <div className={styles.statusRight}>
          <span>Δικηγορικός Σύλλογος Αθηνών</span>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<Workspace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
