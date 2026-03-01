import { useState } from 'react'
import styles from './Header.module.css'

export default function Header({ activeTab, onTabChange, uploadCount }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Brand */}
        <div className={styles.brand}>
          <span className={styles.brandIcon}>⚖</span>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Better Call Chat</span>
            <span className={styles.brandTagline}>Νομική Πλατφόρμα</span>
          </div>
        </div>

        {/* Navigation tabs */}
        <nav className={styles.nav}>
          <button
            className={`${styles.navTab} ${activeTab === 'workspace' ? styles.active : ''}`}
            onClick={() => onTabChange('workspace')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
            </svg>
            Αποφάσεις
          </button>
          <button
            className={`${styles.navTab} ${activeTab === 'upload' ? styles.active : ''}`}
            onClick={() => onTabChange('upload')}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            Ανέβασμα Φακέλου
            {uploadCount > 0 && (
              <span className={styles.badge}>{uploadCount}</span>
            )}
          </button>

        </nav>

        {/* User info */}
        <div className={styles.userArea}>
          <div className={styles.divider} />
          <div className={styles.userInfo}>
            <div className={styles.avatar}>ΔΚ</div>
            <div className={styles.userDetails}>
              <span className={styles.userName}>Δικηγόρος Κ.</span>
              <span className={styles.userRole}>Δικηγόρος • ΔΣΑ</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gold accent line */}
      <div className={styles.accentLine} />
    </header>
  )
}
