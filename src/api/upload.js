/**
 * upload.js — Job-based async file processing
 *
 * Real API (http://192.168.20.164:8000):
 *   POST   /jobs                        → JobResponse  (submit ZIP or single file)
 *   GET    /jobs/{job_id}               → JobResponse  (poll until terminal)
 *   GET    /jobs/{job_id}/files         → FileListResponse
 *
 * Terminal job statuses: done | partial | failed
 * File statuses:         pending | processing | readable | not_readable | failed
 */

import { USE_MOCK, UPLOAD_URL } from './config.js'

const randomUUID = () =>
  crypto.randomUUID?.() ??
  '10000000-1000-4000-8000-100000000000'.replace(/[018]/g, c =>
    (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
  )

export const TERMINAL_STATUSES = new Set(['done', 'partial', 'failed'])

// ─────────────────────────────────────────────────────────────────────────────
// Public API
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Upload a file (ZIP or single file) and create a processing job.
 * @param {File} file
 * @returns {Promise<JobResponse>}
 */
export async function submitJob(file) {
  if (USE_MOCK) return _mockSubmitJob(file)

  const fd = new FormData()
  fd.append('file', file)

  const res = await fetch(`${UPLOAD_URL}/jobs`, { method: 'POST', body: fd })
  if (!res.ok) {
    throw new Error(
      res.status === 400 ? 'Μη έγκυρο αρχείο ZIP' :
      res.status === 413 ? 'Το αρχείο υπερβαίνει το όριο 100 MB' :
      `Σφάλμα διακομιστή (HTTP ${res.status})`
    )
  }
  return res.json()
}

/**
 * Get current job status. Poll until TERMINAL_STATUSES.
 * @param {string} jobId
 * @returns {Promise<JobResponse>}
 */
export async function getJob(jobId) {
  if (USE_MOCK) return _mockGetJob(jobId)

  const res = await fetch(`${UPLOAD_URL}/jobs/${jobId}`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

/**
 * Get ALL files processed within a job, automatically paginating
 * through every page until total is exhausted.
 * @param {string} jobId
 * @returns {Promise<FileListResponse>}  (.files contains every file)
 */
export async function getJobFiles(jobId) {
  if (USE_MOCK) return _mockGetJobFiles(jobId)

  const PAGE_SIZE = 100  // API maximum per request
  let page     = 1
  let total    = null
  let allFiles = []

  do {
    const params = new URLSearchParams({ page, page_size: PAGE_SIZE })
    const res = await fetch(`${UPLOAD_URL}/jobs/${jobId}/files?${params}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()

    allFiles.push(...data.files)
    total = data.total
    page++
  } while (allFiles.length < total)

  return { job_id: jobId, page: 1, page_size: PAGE_SIZE, total, files: allFiles }
}

// ─────────────────────────────────────────────────────────────────────────────
// Mock implementation
// ─────────────────────────────────────────────────────────────────────────────

// In-memory store for mock jobs, keyed by job_id
const _mockStore = new Map()

async function _mockSubmitJob(file) {
  await _delay(600, 1200) // simulate upload transfer time

  const jobId = randomUUID()
  const fileCount = Math.floor(Math.random() * 7) + 3 // 3–9 files

  _mockStore.set(jobId, {
    job_id:          jobId,
    status:          'queued',
    file_count:      fileCount,
    completed_count: 0,
    failed_count:    0,
    error_message:   null,
    created_at:      new Date().toISOString(),
    updated_at:      new Date().toISOString(),
    _tick:           0,
    _files:          _generateMockFiles(jobId, fileCount),
  })

  const job = _mockStore.get(jobId)
  return { ...job }
}

async function _mockGetJob(jobId) {
  await _delay(150, 400)

  const job = _mockStore.get(jobId)
  if (!job) throw new Error(`Job ${jobId} not found`)

  job._tick++
  const t = job._tick

  if (t === 1) {
    // First poll: move to processing, server unpacks the archive
    job.status = 'processing'
  } else if (t <= job.file_count + 1) {
    // Each poll: one more file finishes
    job.completed_count = Math.min(t - 1, job.file_count)
  } else {
    // All done — occasionally one file fails for realism
    const hadFailure = Math.random() < 0.15
    job.failed_count    = hadFailure ? 1 : 0
    job.completed_count = job.file_count - job.failed_count
    job.status          = hadFailure ? 'partial' : 'done'
  }

  job.updated_at = new Date().toISOString()
  return { ...job }
}

async function _mockGetJobFiles(jobId) {
  await _delay(100, 300)

  const job = _mockStore.get(jobId)
  if (!job) throw new Error(`Job ${jobId} not found`)

  return {
    job_id:    jobId,
    page:      1,
    page_size: 100,
    total:     job._files.length,
    files:     job._files,
  }
}

function _generateMockFiles(jobId, count) {
  const NAMES = [
    'ΑΠ_1234_2023.pdf',          'ΕΦ_ΑΘ_789_2023.pdf',
    'ΠΡ_ΠΕΙ_456_2024.pdf',       'απόφαση_εργατικό.pdf',
    'συμφωνητικο_2024.docx',     'σημείωμα_δικηγόρου.docx',
    'εκθεση_πραγματογνώμονα.pdf','εικόνα_εγγράφου.jpg',
    'υπολογιστικό_φύλλο.xlsx',   'κανονισμός_εσωτερικός.pdf',
  ]

  const MIME = {
    pdf:  'application/pdf',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    jpg:  'image/jpeg',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  }

  const VERDICT_REASONS = [
    'Περιέχει επωνυμία δικαστηρίου, αριθμό απόφασης και διατακτικό (ΑΠΟΦΑΣΙΖΕΙ).',
    'Εντοπίστηκε τυπική δομή: ΣΚΕΠΤΙΚΟ, ΓΙΑ ΤΟΥΣ ΛΟΓΟΥΣ ΑΥΤΟΥΣ.',
    'Αρχείο περιέχει πλήρες νομικό κείμενο με αναφορές σε ΑΚ και ΚΠολΔ.',
  ]

  const now = new Date().toISOString()

  return Array.from({ length: count }, (_, i) => {
    const name = NAMES[i % NAMES.length]
    const ext  = name.split('.').pop()
    const r    = Math.random()

    let status, readability, is_verdict, verdict_label, verdict_reason, error_reason

    if (r < 0.50) {
      status        = 'readable'
      readability   = parseFloat((0.75 + Math.random() * 0.24).toFixed(2))
      is_verdict    = true
      verdict_label = 'GREEK_COURT_VERDICT'
      verdict_reason = VERDICT_REASONS[i % VERDICT_REASONS.length]
      error_reason  = null
    } else if (r < 0.78) {
      status        = 'readable'
      readability   = parseFloat((0.45 + Math.random() * 0.40).toFixed(2))
      is_verdict    = false
      verdict_label = null
      verdict_reason = 'Το έγγραφο δεν έχει δομή δικαστικής απόφασης.'
      error_reason  = null
    } else if (r < 0.92) {
      status        = 'not_readable'
      readability   = parseFloat((Math.random() * 0.25).toFixed(2))
      is_verdict    = null
      verdict_label = null
      verdict_reason = null
      error_reason  = 'Ανεπαρκές κείμενο (εικόνα ή σαρωμένο PDF χωρίς OCR).'
    } else {
      status        = 'failed'
      readability   = null
      is_verdict    = null
      verdict_label = null
      verdict_reason = null
      error_reason  = 'Αποτυχία εξαγωγής κειμένου.'
    }

    return {
      file_id:        randomUUID(),
      job_id:         jobId,
      filename:       name,
      mime_type:      MIME[ext] ?? 'application/octet-stream',
      status,
      readability,
      extracted_text: status === 'readable' ? 'ΜΟΝΟΜΕΛΕΣ ΠΡΩΤΟΔΙΚΕΙΟ ΑΘΗΝΩΝ...' : null,
      error_reason,
      is_verdict,
      verdict_label,
      verdict_reason,
      created_at:     now,
      updated_at:     now,
    }
  })
}

function _delay(min, max) {
  return new Promise(r => setTimeout(r, min + Math.random() * (max - min)))
}
