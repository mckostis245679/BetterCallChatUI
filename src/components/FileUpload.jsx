import { useState, useRef, useCallback, useEffect } from 'react'
import styles from './FileUpload.module.css'
import { submitJob, getJob, getJobFiles, TERMINAL_STATUSES } from '../api/upload.js'

const randomUUID = () =>
  crypto.randomUUID?.() ??
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
  )

// ─────────────────────────────────────────────────────────────────────────────
// Label / style maps
// ─────────────────────────────────────────────────────────────────────────────

const JOB_STATUS = {
  queued:     { label: 'Στην ουρά',        cls: 'jsQueued' },
  processing: { label: 'Επεξεργασία…',     cls: 'jsProcessing' },
  done:       { label: 'Ολοκληρώθηκε',    cls: 'jsDone' },
  partial:    { label: 'Μερική επιτυχία',  cls: 'jsPartial' },
  failed:     { label: 'Αποτυχία',         cls: 'jsFailed' },
}

const FILE_STATUS = {
  pending:      { label: 'Εκκρεμεί',        cls: 'fsPending',     icon: '◌' },
  processing:   { label: 'Επεξεργάζεται',   cls: 'fsProcessing',  icon: null   },
  readable:     { label: 'Αναγνώσιμο',      cls: 'fsReadable',    icon: '✓' },
  not_readable: { label: 'Μη αναγνώσιμο',   cls: 'fsNotReadable', icon: '—' },
  failed:       { label: 'Αποτυχία',         cls: 'fsFailed',      icon: '✕' },
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function formatBytes(b) {
  if (!b && b !== 0) return '—'
  const k = 1024, s = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(Math.max(b, 1)) / Math.log(k))
  return parseFloat((b / Math.pow(k, i)).toFixed(1)) + ' ' + s[i]
}

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleString('el-GR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function fileIcon(name = '') {
  const ext = name.split('.').pop().toLowerCase()
  if (['zip', 'tar', 'gz', 'rar'].includes(ext)) return '🗜'
  if (ext === 'pdf')  return '📄'
  if (['doc', 'docx'].includes(ext)) return '📝'
  if (['jpg', 'jpeg', 'png', 'tiff'].includes(ext)) return '🖼'
  if (['xls', 'xlsx'].includes(ext)) return '📊'
  return '📁'
}

function mimeLabel(mime) {
  if (!mime) return ''
  if (mime.includes('pdf'))  return 'PDF'
  if (mime.includes('word')) return 'DOCX'
  if (mime.includes('image'))return mime.split('/')[1]?.toUpperCase() ?? 'IMG'
  if (mime.includes('sheet'))return 'XLSX'
  return mime.split('/')[1]?.toUpperCase() ?? mime
}

// ─────────────────────────────────────────────────────────────────────────────
// localStorage persistence helpers
// ─────────────────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'lexai_jobs_v1'

function loadJobs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const jobs = JSON.parse(raw)
    // Any job that was mid-upload when the page closed can't be resumed
    // (the file object is gone). Mark it as an error.
    return jobs.map(j =>
      j.uploadStatus === 'uploading'
        ? { ...j, uploadStatus: 'error', uploadError: 'Η αποστολή διακόπηκε (ανανέωση σελίδας)' }
        : j
    )
  } catch {
    return []
  }
}

function serializeJobs(jobs) {
  // Strip extracted_text to avoid exceeding the ~5 MB localStorage quota
  return jobs.map(j => ({
    ...j,
    files: j.files.map(f => ({ ...f, extracted_text: null })),
  }))
}

// ─────────────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────────────

export default function FileUpload({ onJobComplete }) {
  const [dragging, setDragging] = useState(false)
  const [jobs, setJobs]         = useState(loadJobs)   // ← hydrate from storage
  const fileInputRef            = useRef(null)
  const folderInputRef          = useRef(null)
  const pollingTokens           = useRef(new Map()) // localId → { active: bool }

  // Persist to localStorage whenever jobs change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializeJobs(jobs)))
    } catch { /* quota exceeded — silently ignore */ }
  }, [jobs])

  // Cleanup all polling on unmount
  useEffect(() => () => {
    pollingTokens.current.forEach(t => { t.active = false })
  }, [])

  const patchJob = useCallback((localId, patch) => {
    setJobs(prev => prev.map(j => j.localId === localId ? { ...j, ...patch } : j))
  }, [])

  // ── Load files for a completed job (also used by retry button) ───────────

  const loadFiles = useCallback(async (jobId, localId) => {
    patchJob(localId, { filesError: null, filesLoading: true })
    try {
      const fl = await getJobFiles(jobId)
      patchJob(localId, {
        files:        fl.files,
        filesExpanded: true,
        filesLoading: false,
      })
      onJobComplete?.(jobId, fl.files)
    } catch (err) {
      patchJob(localId, {
        filesError:   err.message ?? 'Αποτυχία φόρτωσης αρχείων',
        filesLoading: false,
      })
    }
  }, [patchJob, onJobComplete])

  // ── Polling loop ──────────────────────────────────────────────────────────

  const startPolling = useCallback((jobId, localId) => {
    const token = { active: true }
    pollingTokens.current.set(localId, token)

    const poll = async () => {
      if (!token.active) return
      try {
        const job = await getJob(jobId)
        if (!token.active) return

        patchJob(localId, {
          jobStatus:      job.status,
          fileCount:      job.file_count,
          completedCount: job.completed_count,
          failedCount:    job.failed_count,
          errorMessage:   job.error_message,
        })

        if (TERMINAL_STATUSES.has(job.status)) {
          token.active = false
          pollingTokens.current.delete(localId)
          await loadFiles(jobId, localId)
          return
        }
      } catch {
        // network blip — keep retrying
      }
      if (token.active) setTimeout(poll, 2000)
    }

    setTimeout(poll, 1500) // first poll after 1.5 s
  }, [patchJob, loadFiles])

  // On mount: resume polling for in-flight jobs; reload files for terminal
  // jobs that have an empty file list (e.g. the page was refreshed mid-fetch).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    jobs.forEach(job => {
      if (!job.jobId) return
      if (job.uploadStatus === 'submitted' && !TERMINAL_STATUSES.has(job.jobStatus)) {
        startPolling(job.jobId, job.localId)
      } else if (TERMINAL_STATUSES.has(job.jobStatus) && job.files.length === 0 && !job.filesError) {
        loadFiles(job.jobId, job.localId)
      }
    })
  }, []) // intentionally run only on mount

  // ── Submit a file ─────────────────────────────────────────────────────────

  const handleFiles = useCallback(async (fileList) => {
    for (const file of Array.from(fileList)) {
      const localId = randomUUID()

      setJobs(prev => [{
        localId,
        jobId:          null,
        filename:       file.name,
        fileSize:       file.size,
        uploadStatus:   'uploading',  // uploading | submitted | error
        uploadError:    null,
        jobStatus:      null,
        fileCount:      0,
        completedCount: 0,
        failedCount:    0,
        errorMessage:   null,
        files:          [],
        filesExpanded:  false,
        filesLoading:   false,
        filesError:     null,
        createdAt:      null,
      }, ...prev])

      try {
        const job = await submitJob(file)
        patchJob(localId, {
          jobId:          job.job_id,
          uploadStatus:   'submitted',
          jobStatus:      job.status,
          fileCount:      job.file_count,
          completedCount: job.completed_count,
          failedCount:    job.failed_count,
          createdAt:      job.created_at,
        })
        startPolling(job.job_id, localId)
      } catch (err) {
        patchJob(localId, { uploadStatus: 'error', uploadError: err.message })
      }
    }
  }, [patchJob, startPolling])

  // ── Drag & drop ───────────────────────────────────────────────────────────

  const onDrop = useCallback(e => {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files)
  }, [handleFiles])

  const onDragOver  = e => { e.preventDefault(); setDragging(true) }
  const onDragLeave = ()  => setDragging(false)

  const toggleExpand = useCallback(localId => {
    setJobs(prev => prev.map(j =>
      j.localId === localId ? { ...j, filesExpanded: !j.filesExpanded } : j
    ))
  }, [])

  const removeJob = useCallback(localId => {
    // deactivate polling if running
    const t = pollingTokens.current.get(localId)
    if (t) { t.active = false; pollingTokens.current.delete(localId) }
    setJobs(prev => prev.filter(j => j.localId !== localId))
  }, [])

  const verdictCount = jobs.reduce((n, j) =>
    n + j.files.filter(f => f.is_verdict).length, 0)

  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div className={styles.wrapper}>
      {/* Page header */}
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Ανέβασμα Νομικών Αρχείων</h1>
          <p className={styles.subtitle}>
            Ανεβάστε ένα <strong>αρχείο ZIP</strong> που περιέχει δικαστικές αποφάσεις ή οποιοδήποτε
            μεμονωμένο έγγραφο (PDF, DOCX, XLSX). Το σύστημα εξάγει κείμενο και ταξινομεί
            αυτόματα τις ελληνικές δικαστικές αποφάσεις.
          </p>
        </div>
        {verdictCount > 0 && (
          <div className={styles.verdictSummary}>
            <span className={styles.verdictSummaryIcon}>⚖</span>
            <div>
              <strong>{verdictCount}</strong> δικαστικές αποφάσεις<br />
              <span>αναγνωρίστηκαν</span>
            </div>
          </div>
        )}
      </div>

      {/* Drop zone */}
      <div
        className={`${styles.dropZone} ${dragging ? styles.dragging : ''}`}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
      >
        <div className={styles.dropIcon}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
        </div>
        <p className={styles.dropTitle}>
          {dragging ? 'Αφήστε εδώ' : 'Σύρετε & Αφήστε αρχεία ή φάκελο'}
        </p>
        <p className={styles.dropSub}>ZIP, PDF, DOCX ή ολόκληρος φάκελος · μέγιστο 100 MB ανά αρχείο</p>
        <div className={styles.dropActions}>
          <button className={styles.browseBtn} onClick={() => fileInputRef.current?.click()}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
              <polyline points="13 2 13 9 20 9"/>
            </svg>
            Επιλογή Αρχείων
          </button>
          <button className={`${styles.browseBtn} ${styles.browseBtnSecondary}`} onClick={() => folderInputRef.current?.click()}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
            </svg>
            Επιλογή Φακέλου
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className={styles.hiddenInput}
          onChange={e => e.target.files?.length && handleFiles(e.target.files)}
        />
        <input
          ref={folderInputRef}
          type="file"
          webkitdirectory=""
          multiple
          className={styles.hiddenInput}
          onChange={e => e.target.files?.length && handleFiles(e.target.files)}
        />
      </div>

      {/* Jobs list */}
      {jobs.length > 0 && (
        <div className={styles.jobsList}>
          <div className={styles.jobsListHeader}>
            <span className={styles.jobsListTitle}>Εργασίες ({jobs.length})</span>
            <button
              className={styles.clearDoneBtn}
              onClick={() => setJobs(prev => prev.filter(j =>
                !TERMINAL_STATUSES.has(j.jobStatus) && j.uploadStatus !== 'error'
              ))}
            >
              Εκκαθάριση ολοκληρωμένων
            </button>
          </div>

          {jobs.map(job => (
            <JobCard
              key={job.localId}
              job={job}
              onToggleExpand={() => toggleExpand(job.localId)}
              onRemove={() => removeJob(job.localId)}
              onRetryLoadFiles={() => job.jobId && loadFiles(job.jobId, job.localId)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// JobCard
// ─────────────────────────────────────────────────────────────────────────────

function JobCard({ job, onToggleExpand, onRemove, onRetryLoadFiles }) {
  const isTerminal  = TERMINAL_STATUSES.has(job.jobStatus)
  const isUploading = job.uploadStatus === 'uploading'
  const isError     = job.uploadStatus === 'error'
  const pct         = job.fileCount > 0
    ? Math.round((job.completedCount / job.fileCount) * 100)
    : 0

  const jobMeta = job.jobStatus ? JOB_STATUS[job.jobStatus] : null
  const verdicts = job.files.filter(f => f.is_verdict)

  return (
    <div className={`${styles.jobCard} ${isError ? styles.jobCardError : ''} ${isTerminal && !isError ? styles[`jobCard_${job.jobStatus}`] : ''}`}>

      {/* ── Header row ── */}
      <div className={styles.jobCardHeader}>
        <span className={styles.jobFileIcon}>{fileIcon(job.filename)}</span>

        <div className={styles.jobFileInfo}>
          <span className={styles.jobFilename} title={job.filename}>{job.filename}</span>
          <span className={styles.jobMeta}>
            {formatBytes(job.fileSize)}
            {job.createdAt && <> · {formatDate(job.createdAt)}</>}
            {job.jobId && <> · <code className={styles.jobIdCode}>{job.jobId.slice(0, 8)}…</code></>}
          </span>
        </div>

        <div className={styles.jobBadgeGroup}>
          {/* Upload status */}
          {isUploading && (
            <span className={`${styles.badge} ${styles.badgeUploading}`}>
              <span className={styles.badgeSpinner} /> Αποστολή…
            </span>
          )}

          {/* Job status badge */}
          {jobMeta && (
            <span className={`${styles.badge} ${styles[jobMeta.cls]} ${!isTerminal ? styles.badgePulse : ''}`}>
              {!isTerminal && job.jobStatus === 'processing' && <span className={styles.badgeSpinner} />}
              {job.jobStatus === 'queued' && '◌ '}
              {jobMeta.label}
            </span>
          )}

          {/* Error */}
          {isError && (
            <span className={`${styles.badge} ${styles.badgeError}`} title={job.uploadError}>
              ✕ {job.uploadError}
            </span>
          )}

          {/* Verdict count pill */}
          {verdicts.length > 0 && (
            <span className={styles.verdictPill}>⚖ {verdicts.length}</span>
          )}

          {/* Expand / collapse */}
          {isTerminal && (job.files.length > 0 || job.filesLoading) && (
            <button className={styles.expandBtn} onClick={onToggleExpand} title="Προβολή αρχείων">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                style={{ transform: job.filesExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
          )}

          {/* Remove */}
          {(isTerminal || isError) && (
            <button className={styles.removeJobBtn} onClick={onRemove} title="Αφαίρεση">×</button>
          )}
        </div>
      </div>

      {/* ── Progress bar (while processing) ── */}
      {job.uploadStatus === 'submitted' && !isTerminal && (
        <div className={styles.jobProgress}>
          <div className={styles.progressTrack}>
            {job.fileCount > 0
              ? <div className={styles.progressFill} style={{ width: `${pct}%` }} />
              : <div className={`${styles.progressFill} ${styles.progressIndeterminate}`} />
            }
          </div>
          <span className={styles.progressText}>
            {job.fileCount > 0
              ? <>{job.completedCount} / {job.fileCount} αρχεία · {pct}%
                  {job.failedCount > 0 && <span className={styles.failedCount}> · {job.failedCount} αποτυχίες</span>}
                </>
              : 'Αναμονή επεξεργασίας…'
            }
          </span>
        </div>
      )}

      {/* ── Terminal summary bar ── */}
      {isTerminal && (
        <div className={styles.jobSummary}>
          <span className={styles.summaryItem}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            </svg>
            {job.fileCount} αρχεία σύνολο
          </span>
          <span className={`${styles.summaryItem} ${styles.summaryDone}`}>
            ✓ {job.completedCount} επεξεργάστηκαν
          </span>
          {job.failedCount > 0 && (
            <span className={`${styles.summaryItem} ${styles.summaryFailed}`}>
              ✕ {job.failedCount} αποτυχίες
            </span>
          )}
          {verdicts.length > 0 && (
            <span className={`${styles.summaryItem} ${styles.summaryVerdict}`}>
              ⚖ {verdicts.length} δικαστικές αποφάσεις
            </span>
          )}
        </div>
      )}

      {/* ── File breakdown table ── */}
      {isTerminal && (
        <>
          {/* Loading spinner */}
          {job.filesLoading && (
            <div className={styles.filesState}>
              <span className={styles.badgeSpinner} />
              Φόρτωση αρχείων…
            </div>
          )}

          {/* Error + retry */}
          {!job.filesLoading && job.filesError && (
            <div className={styles.filesState}>
              <span className={styles.filesErrorText}>
                ⚠ {job.filesError}
              </span>
              <button className={styles.retryBtn} onClick={onRetryLoadFiles}>
                Επανάληψη
              </button>
            </div>
          )}

          {/* Table */}
          {!job.filesLoading && !job.filesError && job.filesExpanded && job.files.length > 0 && (
            <div className={styles.fileTable}>
              <div className={styles.fileTableHead}>
                <span>Αρχείο</span>
                <span>Τύπος</span>
                <span>Κατάσταση</span>
                <span>Αναγνωσιμότητα</span>
                <span>Ταξινόμηση</span>
              </div>
              {job.files.map(f => (
                <FileRow key={f.file_id} file={f} />
              ))}
            </div>
          )}
        </>
      )}

      {/* Error message from job itself */}
      {job.errorMessage && (
        <div className={styles.jobErrorMsg}>⚠ {job.errorMessage}</div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// FileRow — one row in the file breakdown table
// ─────────────────────────────────────────────────────────────────────────────

function FileRow({ file }) {
  const fs     = FILE_STATUS[file.status] ?? { label: file.status, cls: 'fsPending', icon: '?' }
  const rdPct  = file.readability != null ? Math.round(file.readability * 100) : null

  return (
    <div className={`${styles.fileRow} ${styles[fs.cls]}`}>
      {/* Filename */}
      <span className={styles.frFilename} title={file.filename}>
        {fileIcon(file.filename)} {file.filename}
      </span>

      {/* MIME type */}
      <span className={styles.frMime}>{mimeLabel(file.mime_type)}</span>

      {/* Status */}
      <span className={`${styles.frStatus} ${styles[fs.cls]}`}>
        {file.status === 'processing'
          ? <span className={styles.miniSpinner} />
          : fs.icon
        }
        {' '}{fs.label}
      </span>

      {/* Readability score */}
      <span className={styles.frReadability}>
        {rdPct != null ? (
          <span className={`${styles.rdBadge} ${rdPct >= 75 ? styles.rdHigh : rdPct >= 40 ? styles.rdMid : styles.rdLow}`}>
            {rdPct}%
          </span>
        ) : '—'}
      </span>

      {/* Verdict classification */}
      <span className={styles.frVerdict}>
        {file.is_verdict === true && (
          <span className={styles.verdictBadge} title={file.verdict_reason ?? ''}>
            ⚖ Δικαστική Απόφαση
          </span>
        )}
        {file.is_verdict === false && (
          <span className={styles.notVerdictBadge} title={file.verdict_reason ?? ''}>
            — Άλλο έγγραφο
          </span>
        )}
        {file.is_verdict === null && file.error_reason && (
          <span className={styles.errorReason} title={file.error_reason}>
            {file.error_reason.length > 40 ? file.error_reason.slice(0, 40) + '…' : file.error_reason}
          </span>
        )}
      </span>
    </div>
  )
}
