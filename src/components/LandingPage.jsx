import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()
  const onEnter = () => navigate('/app')

  return (
    <div className="landing">

      {/* ── Nav ── */}
      <nav className="landing-nav">
        <div className="landing-logo">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span>Better Call Chat</span>
        </div>
        <button className="landing-nav-cta" onClick={onEnter}>Είσοδος</button>
      </nav>

      {/* ── Hero ── */}
      <section className="landing-hero">
        <div className="landing-hero-badge">
          <span className="landing-badge-dot" />
          Αύριο έχετε ακρόαση. Η στρατηγική είναι έτοιμη.
        </div>

        <h1 className="landing-headline">
          Αποφάσεις που<br />
          <span className="landing-headline-accent">σας παίρνουν μέρες</span><br />
          — σε δευτερόλεπτα
        </h1>

        <p className="landing-sub">
          Ανεβάστε τα αρχεία σας. Το σύστημα βρίσκει τις δικαστικές αποφάσεις,
          τις αναλύει και σας δίνει στρατηγική πριν προλάβετε να ανοίξετε το πρώτο PDF.
        </p>

        <div className="landing-actions">
          <button className="landing-btn-primary" onClick={onEnter}>
            Ξεκινήστε τώρα
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        {/* Mock chat UI */}
        <div className="landing-hero-visual">
          <div className="landing-card-mock">
            <div className="mock-bar">
              <span className="mock-dot r" /><span className="mock-dot y" /><span className="mock-dot g" />
              <span className="mock-title">Better Call Chat — Νομικός Βοηθός</span>
            </div>
            <div className="mock-chat-area">
              <div className="mock-msg user">
                Παρόμοιες υποθέσεις εργατικού δικαίου όπου κέρδισε ο ενάγων
              </div>
              <div className="mock-msg assistant">
                <div className="mock-result-row">
                  <span className="mock-badge win">Κέρδισε</span>
                  <span className="mock-result-text">ΑΠ 312/2023 · Αθήνα · Αποζ. €42.000</span>
                </div>
                <div className="mock-result-row">
                  <span className="mock-badge win">Κέρδισε</span>
                  <span className="mock-result-text">ΜΠΑ 87/2023 · Αδικ. απόλυση · €28.500</span>
                </div>
                <div className="mock-result-row">
                  <span className="mock-badge win">Κέρδισε</span>
                  <span className="mock-result-text">ΕφΑθ 554/2022 · Υπερωρίες · €15.200</span>
                </div>
                <div className="mock-hint">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  Βρέθηκαν 18 σχετικές αποφάσεις · Ανοίξτε μια για επιχειρήματα
                </div>
              </div>
            </div>
            <div className="mock-input-row">
              <div className="mock-input-fake">Περιγράψτε την υπόθεσή σας...</div>
              <div className="mock-send">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="landing-problem">
        <div className="problem-inner">
          <div className="problem-quote">
            <div className="problem-quote-line">
              <span className="problem-speaker">Δικηγόρος Α:</span>
              <span>"Αύριο έχουμε ακρόαση. Χρειαζόμαστε στρατηγική απόψε."</span>
            </div>
            <div className="problem-quote-line">
              <span className="problem-speaker">Δικηγόρος Β:</span>
              <span>"Βάσει παρόμοιων αποφάσεων;"</span>
            </div>
            <div className="problem-quote-line">
              <span className="problem-speaker">Δικηγόρος Α:</span>
              <span>"Ναι."</span>
            </div>
            <div className="problem-quote-line">
              <span className="problem-speaker">Δικηγόρος Α:</span>
              <span className="problem-pain">"Αυτό παίρνει μέρες."</span>
            </div>
          </div>
          <div className="problem-steps">
            <div className="problem-step bad">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
              </svg>
              Ψάξε στους φακέλους
            </div>
            <div className="problem-arrow">→</div>
            <div className="problem-step bad">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              Άνοιξε τα PDFs
            </div>
            <div className="problem-arrow">→</div>
            <div className="problem-step bad">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Διάβασε, φίλτραρε
            </div>
            <div className="problem-arrow">→</div>
            <div className="problem-step bad">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
              Κατέγραψε επιχειρήματα
            </div>
            <div className="problem-arrow">→</div>
            <div className="problem-step bad final-bad">
              Μέρες χαμένες
            </div>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="landing-how">
        <p className="landing-section-label">Πώς λειτουργεί</p>
        <h2 className="landing-section-title">Από αρχεία σε στρατηγική</h2>

        <div className="how-steps">

          <div className="how-step">
            <div className="how-step-num">1</div>
            <div className="how-step-content">
              <h3>Ανεβάστε τα αρχεία σας</h3>
              <p>Σύρετε ολόκληρο τον φάκελο. PDFs, σαρωμένα έγγραφα, οτιδήποτε.</p>
            </div>
            <div className="how-step-visual upload-visual">
              <div className="vis-folder">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
                </svg>
                <span>87 αρχεία</span>
              </div>
              <div className="vis-arrow-down">↓</div>
              <div className="vis-progress-bar"><div className="vis-progress-fill" /></div>
            </div>
          </div>

          <div className="how-connector" />

          <div className="how-step">
            <div className="how-step-num">2</div>
            <div className="how-step-content">
              <h3>Φιλτράρισμα δικαστικών αποφάσεων</h3>
              <p>Το σύστημα κρατά μόνο τις δικαστικές αποφάσεις. Τα υπόλοιπα έγγραφα απορρίπτονται.</p>
            </div>
            <div className="how-step-visual filter-visual">
              <div className="vis-file-row">
                <span className="vis-file keep">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  Απόφαση ΑΠ 312
                </span>
                <span className="vis-file keep">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  ΕφΑθ 87/2023
                </span>
                <span className="vis-file discard">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  Συμβόλαιο.pdf
                </span>
                <span className="vis-file discard">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  Επιστολή.pdf
                </span>
              </div>
            </div>
          </div>

          <div className="how-connector" />

          <div className="how-step">
            <div className="how-step-num">3</div>
            <div className="how-step-content">
              <h3>OCR — Σαρωμένα σε κείμενο</h3>
              <p>Ακόμα και σαρωμένα έγγραφα μετατρέπονται αυτόματα σε αναζητήσιμο κείμενο.</p>
            </div>
            <div className="how-step-visual ocr-visual">
              <div className="vis-ocr-row">
                <div className="vis-scan-lines">
                  <div className="vis-scan-line blurry" />
                  <div className="vis-scan-line blurry mid" />
                  <div className="vis-scan-line blurry short" />
                </div>
                <div className="vis-ocr-arrow">→</div>
                <div className="vis-scan-lines">
                  <div className="vis-scan-line clear" />
                  <div className="vis-scan-line clear mid" />
                  <div className="vis-scan-line clear short" />
                </div>
              </div>
              <div className="vis-ocr-label">Scan → Κείμενο</div>
            </div>
          </div>

          <div className="how-connector" />

          <div className="how-step">
            <div className="how-step-num">4</div>
            <div className="how-step-content">
              <h3>ΤΝ εξάγει δομημένα δεδομένα</h3>
              <p>Κάθε απόφαση γίνεται δομημένη εγγραφή: δικαστήριο, κατηγορία, αποτέλεσμα, επιχειρήματα, ποσά.</p>
            </div>
            <div className="how-step-visual data-visual">
              <div className="vis-field-row"><span className="vis-field-key">Δικαστήριο</span><span className="vis-field-val">Άρειος Πάγος</span></div>
              <div className="vis-field-row"><span className="vis-field-key">Αποτέλεσμα</span><span className="vis-field-val outcome-win">Νίκη ενάγοντα</span></div>
              <div className="vis-field-row"><span className="vis-field-key">Ποσό</span><span className="vis-field-val">€ 42.000</span></div>
              <div className="vis-field-row"><span className="vis-field-key">Επιχ. ενάγοντα</span><span className="vis-field-val dim">3 επιχειρήματα ↗</span></div>
            </div>
          </div>

          <div className="how-connector" />

          <div className="how-step">
            <div className="how-step-num">5</div>
            <div className="how-step-content">
              <h3>Ρωτήστε, αναζητήστε, στρατηγικέψτε</h3>
              <p>Περιγράψτε την υπόθεσή σας. Βρείτε παρόμοιες αποφάσεις, επιχειρήματα που δούλεψαν, αυτά που απορρίφθηκαν.</p>
            </div>
            <div className="how-step-visual chat-visual">
              <div className="vis-chat-msg">
                "Αδικ. απόλυση, παρόμοιες αποφάσεις"
              </div>
              <div className="vis-chat-reply">
                18 αποφάσεις βρέθηκαν →
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── Features ── */}
      <section className="landing-features">
        <p className="landing-section-label">Δυνατότητες</p>
        <h2 className="landing-section-title">Ό,τι χρειάζεται ο δικηγόρος σήμερα</h2>

        <div className="landing-feature-grid">
          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <h3>Σημασιολογική Αναζήτηση</h3>
            <p>Γράψτε με φυσική γλώσσα — "εργατικές υποθέσεις όπου κέρδισε ο ενάγων". Το σύστημα καταλαβαίνει την πρόθεση, όχι απλώς τις λέξεις.</p>
          </div>

          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <h3>Ανάλυση Επιχειρημάτων</h3>
            <p>Κάθε απόφαση αναλύεται: επιχειρήματα ενάγοντα, εναγόμενου, τι έγινε δεκτό, τι απορρίφθηκε. Μάθετε τι δουλεύει.</p>
          </div>

          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <line x1="3" y1="9" x2="21" y2="9"/>
                <line x1="9" y1="21" x2="9" y2="9"/>
              </svg>
            </div>
            <h3>Δομημένο Αρχείο</h3>
            <p>Φιλτράρετε ανά δικαστήριο, κατηγορία, αποτέλεσμα, δικαστή ή χρονική περίοδο. Εκατοντάδες αποφάσεις σε λίγα κλικ.</p>
          </div>

          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <h3>Υποστήριξη OCR</h3>
            <p>Σαρωμένα έγγραφα δεκαετιών μετατρέπονται σε αναζητήσιμο κείμενο. Τίποτα δεν χάνεται.</p>
          </div>

          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>Chat με το Αρχείο σας</h3>
            <p>Ρωτήστε οτιδήποτε για τις αποφάσεις σας. Λάβετε απαντήσεις με άμεσες παραπομπές στις πηγές.</p>
          </div>

          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
              </svg>
            </div>
            <h3>Στρατηγική σε Δευτερόλεπτα</h3>
            <p>Επικολλήστε την περιγραφή της νέας υπόθεσής σας και βρείτε παρόμοιες αποφάσεις αμέσως.</p>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="landing-stats">
        <div className="stat-item">
          <div className="stat-number">532</div>
          <div className="stat-label">Αποφάσεις ευρετηριασμένες</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">&lt; 2"</div>
          <div className="stat-label">Χρόνος αναζήτησης</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">100%</div>
          <div className="stat-label">Αυτόματη εξαγωγή δεδομένων</div>
        </div>
        <div className="stat-divider" />
        <div className="stat-item">
          <div className="stat-number">OCR</div>
          <div className="stat-label">Υποστήριξη σαρωμένων PDFs</div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="landing-cta-section">
        <div className="cta-inner">
          <div className="cta-dialogue">
            <p className="cta-line-a">"Η στρατηγική είναι έτοιμη;"</p>
            <p className="cta-line-b">"Ναι."</p>
          </div>
          <div className="cta-right">
            <h2>Ξεκινήστε τώρα</h2>
            <p>Ανεβάστε τα αρχεία σας και αφήστε το σύστημα να κάνει τη δουλειά.</p>
            <button className="landing-btn-primary" onClick={onEnter}>
              Είσοδος στο σύστημα
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          Better Call Chat
        </div>
        <span>© 2025 Better Call Chat. Με επιφύλαξη παντός δικαιώματος.</span>
      </footer>

      <style>{`
        .landing {
          min-height: 100vh;
          background: var(--navy);
          color: var(--text-light);
          font-family: 'Inter', sans-serif;
          display: flex;
          flex-direction: column;
        }

        /* ── Nav ── */
        .landing-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 48px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          flex-shrink: 0;
        }
        .landing-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--gold);
          font-size: 16px;
          font-weight: 700;
          letter-spacing: 0.3px;
        }
        .landing-nav-cta {
          padding: 7px 20px;
          border-radius: var(--radius);
          border: 1px solid var(--navy-border);
          color: var(--text-light);
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          background: transparent;
          transition: border-color 0.15s, color 0.15s;
        }
        .landing-nav-cta:hover { border-color: var(--gold); color: var(--gold); }

        /* ── Hero ── */
        .landing-hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 72px 48px 80px;
          gap: 22px;
        }
        .landing-hero-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11.5px;
          color: var(--gold);
          letter-spacing: 0.5px;
          background: rgba(201,168,76,0.1);
          border: 1px solid rgba(201,168,76,0.25);
          padding: 5px 14px;
          border-radius: 999px;
        }
        .landing-badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--gold);
          flex-shrink: 0;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .landing-headline {
          font-size: clamp(34px, 5vw, 60px);
          font-weight: 800;
          line-height: 1.12;
          color: var(--white);
          letter-spacing: -1px;
          max-width: 700px;
        }
        .landing-headline-accent { color: var(--gold); }
        .landing-sub {
          font-size: 15.5px;
          line-height: 1.65;
          color: rgba(212,219,232,0.65);
          max-width: 520px;
        }
        .landing-actions { display: flex; gap: 12px; margin-top: 4px; }
        .landing-btn-primary {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 13px 28px;
          border-radius: var(--radius);
          background: var(--gold);
          color: var(--navy);
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          border: none;
          transition: background 0.15s, transform 0.15s;
        }
        .landing-btn-primary:hover {
          background: var(--gold-light);
          transform: translateY(-1px);
        }

        /* Mock chat card */
        .landing-hero-visual {
          margin-top: 12px;
          width: 100%;
          max-width: 480px;
        }
        .landing-card-mock {
          background: var(--navy-mid);
          border: 1px solid var(--navy-border);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }
        .mock-bar {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 14px;
          background: var(--navy-light);
          border-bottom: 1px solid var(--navy-border);
        }
        .mock-dot { width: 10px; height: 10px; border-radius: 50%; }
        .mock-dot.r { background: #ff5f57; }
        .mock-dot.y { background: #febc2e; }
        .mock-dot.g { background: #28c840; }
        .mock-title {
          margin-left: 6px;
          font-size: 11px;
          color: rgba(212,219,232,0.4);
        }
        .mock-chat-area {
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .mock-msg {
          border-radius: var(--radius);
          font-size: 12.5px;
          padding: 9px 12px;
          line-height: 1.5;
        }
        .mock-msg.user {
          background: rgba(201,168,76,0.15);
          border: 1px solid rgba(201,168,76,0.25);
          color: var(--gold);
          align-self: flex-end;
          max-width: 85%;
        }
        .mock-msg.assistant {
          background: var(--navy-light);
          border: 1px solid var(--navy-border);
          color: var(--text-light);
          align-self: flex-start;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .mock-result-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .mock-badge {
          font-size: 10px;
          font-weight: 600;
          padding: 2px 7px;
          border-radius: 4px;
          flex-shrink: 0;
        }
        .mock-badge.win {
          background: rgba(40,200,100,0.15);
          color: #4ade80;
          border: 1px solid rgba(40,200,100,0.25);
        }
        .mock-result-text { font-size: 11.5px; color: rgba(212,219,232,0.75); }
        .mock-hint {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 10.5px;
          color: rgba(212,219,232,0.35);
          margin-top: 2px;
          padding-top: 6px;
          border-top: 1px solid rgba(255,255,255,0.05);
        }
        .mock-input-row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          border-top: 1px solid var(--navy-border);
        }
        .mock-input-fake {
          flex: 1;
          font-size: 12px;
          color: rgba(212,219,232,0.25);
          background: var(--navy-light);
          border: 1px solid var(--navy-border);
          border-radius: var(--radius);
          padding: 7px 11px;
        }
        .mock-send {
          width: 28px; height: 28px;
          border-radius: var(--radius);
          background: var(--gold);
          display: flex; align-items: center; justify-content: center;
          color: var(--navy);
          flex-shrink: 0;
        }

        /* ── Problem ── */
        .landing-problem {
          background: var(--cream);
          padding: 56px 48px;
        }
        .problem-inner {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 32px;
          align-items: center;
        }
        .problem-quote {
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: var(--white);
          border: 1px solid var(--cream-dark);
          border-radius: var(--radius-lg);
          padding: 28px 32px;
          max-width: 560px;
          width: 100%;
          box-shadow: var(--shadow-sm);
        }
        .problem-quote-line {
          display: flex;
          gap: 10px;
          font-size: 14px;
          line-height: 1.5;
          color: var(--text-main);
        }
        .problem-speaker {
          font-weight: 700;
          color: var(--navy);
          flex-shrink: 0;
          min-width: 110px;
        }
        .problem-pain {
          color: #c0392b;
          font-weight: 600;
        }
        .problem-steps {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
        }
        .problem-step {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 14px;
          border-radius: var(--radius);
          font-size: 13px;
          font-weight: 500;
        }
        .problem-step.bad {
          background: rgba(192,57,43,0.08);
          border: 1px solid rgba(192,57,43,0.2);
          color: #c0392b;
        }
        .problem-step.final-bad {
          background: rgba(192,57,43,0.15);
          border-color: rgba(192,57,43,0.35);
          font-weight: 700;
        }
        .problem-arrow {
          font-size: 18px;
          color: var(--text-muted);
          font-weight: 300;
        }

        /* ── How it works ── */
        .landing-how {
          padding: 72px 48px;
          background: var(--navy);
          text-align: center;
        }
        .landing-section-label {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: var(--gold);
          opacity: 0.7;
          margin-bottom: 10px;
        }
        .landing-how .landing-section-label { color: var(--gold); opacity: 0.7; }
        .landing-section-title {
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 700;
          color: var(--white);
          margin-bottom: 48px;
        }
        .landing-features .landing-section-title { color: var(--navy); }

        .how-steps {
          max-width: 860px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 0;
        }
        .how-step {
          display: grid;
          grid-template-columns: 40px 1fr 200px;
          gap: 20px;
          align-items: start;
          text-align: left;
          padding: 28px 0;
        }
        .how-connector {
          width: 2px;
          height: 24px;
          background: rgba(201,168,76,0.2);
          margin-left: 19px;
        }
        .how-step-num {
          width: 40px; height: 40px;
          border-radius: 50%;
          background: rgba(201,168,76,0.12);
          border: 1px solid rgba(201,168,76,0.3);
          color: var(--gold);
          font-weight: 700;
          font-size: 15px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .how-step-content h3 {
          font-size: 15px;
          font-weight: 600;
          color: var(--white);
          margin-bottom: 6px;
        }
        .how-step-content p {
          font-size: 13.5px;
          color: rgba(212,219,232,0.55);
          line-height: 1.6;
        }

        /* Step visuals */
        .how-step-visual {
          background: var(--navy-mid);
          border: 1px solid var(--navy-border);
          border-radius: var(--radius);
          padding: 12px 14px;
          font-size: 12px;
        }
        .vis-folder {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(212,219,232,0.55);
        }
        .vis-arrow-down {
          text-align: center;
          color: var(--gold);
          font-size: 16px;
          margin: 6px 0;
        }
        .vis-progress-bar {
          height: 4px;
          background: rgba(255,255,255,0.08);
          border-radius: 2px;
          overflow: hidden;
        }
        .vis-progress-fill {
          height: 100%;
          width: 72%;
          background: var(--gold);
          border-radius: 2px;
        }
        .vis-file-row {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .vis-file {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11.5px;
          padding: 3px 0;
        }
        .vis-file.keep { color: #4ade80; }
        .vis-file.discard { color: rgba(212,219,232,0.25); text-decoration: line-through; }
        .vis-ocr-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .vis-scan-lines {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .vis-scan-line {
          height: 6px;
          border-radius: 3px;
        }
        .vis-scan-line.blurry {
          background: rgba(255,255,255,0.12);
          filter: blur(1px);
        }
        .vis-scan-line.clear {
          background: rgba(255,255,255,0.35);
        }
        .vis-scan-line.mid { width: 70%; }
        .vis-scan-line.short { width: 45%; }
        .vis-ocr-arrow {
          color: var(--gold);
          font-size: 16px;
          flex-shrink: 0;
        }
        .vis-ocr-label {
          text-align: center;
          font-size: 10px;
          color: rgba(212,219,232,0.3);
          margin-top: 6px;
        }
        .vis-field-row {
          display: flex;
          justify-content: space-between;
          gap: 8px;
          padding: 4px 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .vis-field-row:last-child { border-bottom: none; }
        .vis-field-key {
          font-size: 10.5px;
          color: rgba(212,219,232,0.4);
        }
        .vis-field-val {
          font-size: 10.5px;
          color: rgba(212,219,232,0.75);
          font-weight: 500;
        }
        .vis-field-val.outcome-win { color: #4ade80; }
        .vis-field-val.dim { color: rgba(212,219,232,0.35); }
        .vis-chat-msg {
          background: rgba(201,168,76,0.12);
          border: 1px solid rgba(201,168,76,0.2);
          border-radius: var(--radius);
          padding: 7px 10px;
          font-size: 11.5px;
          color: var(--gold);
          margin-bottom: 7px;
        }
        .vis-chat-reply {
          font-size: 11.5px;
          color: #4ade80;
          padding-left: 4px;
        }

        /* ── Features ── */
        .landing-features {
          padding: 72px 48px;
          background: var(--cream);
          color: var(--text-main);
          text-align: center;
        }
        .landing-feature-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 18px;
          max-width: 960px;
          margin: 0 auto;
          text-align: left;
        }
        .landing-feature-card {
          background: var(--white);
          border: 1px solid var(--cream-dark);
          border-radius: var(--radius-lg);
          padding: 22px;
          box-shadow: var(--shadow-sm);
          transition: box-shadow 0.15s, transform 0.15s;
        }
        .landing-feature-card:hover {
          box-shadow: var(--shadow-md);
          transform: translateY(-2px);
        }
        .landing-feature-card h3 {
          font-size: 14.5px;
          font-weight: 600;
          color: var(--navy);
          margin: 10px 0 7px;
        }
        .landing-feature-card p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .feature-icon {
          width: 38px; height: 38px;
          border-radius: var(--radius);
          background: rgba(15,31,61,0.06);
          display: flex; align-items: center; justify-content: center;
          color: var(--navy);
        }

        /* ── Stats ── */
        .landing-stats {
          background: var(--navy-mid);
          border-top: 1px solid rgba(255,255,255,0.06);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 40px 48px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 0;
          flex-wrap: wrap;
        }
        .stat-item {
          text-align: center;
          padding: 0 48px;
        }
        .stat-number {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          color: var(--gold);
          letter-spacing: -0.5px;
          line-height: 1;
          margin-bottom: 6px;
        }
        .stat-label {
          font-size: 12px;
          color: rgba(212,219,232,0.45);
          font-weight: 500;
        }
        .stat-divider {
          width: 1px;
          height: 48px;
          background: rgba(255,255,255,0.08);
          flex-shrink: 0;
        }

        /* ── CTA ── */
        .landing-cta-section {
          padding: 72px 48px;
          background: var(--navy);
          border-top: 1px solid rgba(201,168,76,0.12);
        }
        .cta-inner {
          max-width: 800px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: center;
        }
        .cta-dialogue {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .cta-line-a {
          font-size: clamp(18px, 2.5vw, 24px);
          color: rgba(212,219,232,0.55);
          font-style: italic;
          font-weight: 400;
        }
        .cta-line-b {
          font-size: clamp(28px, 4vw, 48px);
          font-weight: 800;
          color: var(--gold);
          letter-spacing: -0.5px;
        }
        .cta-right {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .cta-right h2 {
          font-size: clamp(20px, 2.8vw, 28px);
          font-weight: 700;
          color: var(--white);
        }
        .cta-right p {
          font-size: 14px;
          color: rgba(212,219,232,0.55);
          line-height: 1.6;
        }

        /* ── Footer ── */
        .landing-footer {
          padding: 20px 48px;
          background: var(--navy);
          border-top: 1px solid rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .landing-footer-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--gold);
          font-size: 13px;
          font-weight: 600;
        }
        .landing-footer span {
          font-size: 11px;
          color: rgba(212,219,232,0.25);
        }

        @media (max-width: 768px) {
          .landing-nav { padding: 14px 20px; }
          .landing-hero { padding: 48px 20px 56px; }
          .landing-problem { padding: 40px 20px; }
          .landing-how { padding: 48px 20px; }
          .how-step { grid-template-columns: 40px 1fr; }
          .how-step-visual { display: none; }
          .landing-features { padding: 48px 20px; }
          .landing-stats { padding: 32px 20px; gap: 24px; }
          .stat-item { padding: 0 20px; }
          .stat-divider { display: none; }
          .landing-cta-section { padding: 48px 20px; }
          .cta-inner { grid-template-columns: 1fr; gap: 24px; }
          .landing-footer {
            padding: 16px 20px;
            flex-direction: column;
            gap: 8px;
            text-align: center;
          }
          .problem-steps { flex-direction: column; align-items: flex-start; }
          .problem-arrow { transform: rotate(90deg); margin-left: 20px; }
        }
      `}</style>
    </div>
  )
}
