import { useState, useCallback } from 'react'
import Header from './components/Header'
import FileUpload from './components/FileUpload'
import ChatPanel from './components/ChatPanel'
import DecisionsPanel from './components/DecisionsPanel'
import styles from './App.module.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('workspace') // 'workspace' | 'upload'
  const [uploadCount, setUploadCount] = useState(0)
  const [pendingHighlight, setPendingHighlight] = useState(null)
  const [chatResults, setChatResults] = useState(null)

  const handleJobComplete = useCallback((_jobId, files) => {
    const verdicts = files.filter(f => f.is_verdict).length
    setUploadCount(c => c + Math.max(verdicts, 1))
  }, [])

  const handleHighlight = useCallback((text) => {
    setPendingHighlight(text)
    // Switch to workspace if not already there
    setActiveTab('workspace')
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
            {/* Chat panel — left third */}
            <div className={styles.chatCol}>
              <ChatPanel
                pendingHighlight={pendingHighlight}
                onHighlightConsumed={handleHighlightConsumed}
                onResults={handleResults}
              />
            </div>

            {/* Resizer handle (visual only) */}
            <div className={styles.resizer} />

            {/* Decisions panel — right two thirds */}
            <div className={styles.decisionsCol}>
              <DecisionsPanel
                onHighlight={handleHighlight}
                chatResults={chatResults}
                onClearResults={handleClearResults}
              />
            </div>
          </div>
        )}
      </main>

      {/* Status bar */}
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
