import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const navigate = useNavigate()
  const onEnter = () => navigate('/app')
  return (
    <div className="landing">

      {/* ── Nav ── */}
      <nav className="landing-nav">
        <div className="landing-logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
          <span>LexAI</span>
        </div>
        <button className="landing-nav-cta" onClick={onEnter}>Είσοδος</button>
      </nav>

      {/* ── Hero ── */}
      <section className="landing-hero">
        <div className="landing-hero-badge">
          <span className="landing-badge-dot" />
          Δικηγορικός Σύλλογος Αθηνών · v1.0
        </div>

        <h1 className="landing-headline">
          Τεχνητή Νοημοσύνη<br />
          <span className="landing-headline-accent">στην υπηρεσία</span><br />
          του δικηγόρου
        </h1>

        <p className="landing-sub">
          Αναλύστε νομικά έγγραφα, αναζητήστε αποφάσεις και λάβετε άμεσες
          απαντήσεις από τον ΤΝ νομικό βοηθό σας — όλα σε ένα περιβάλλον.
        </p>

        <div className="landing-actions">
          <button className="landing-btn-primary" onClick={onEnter}>
            Ξεκινήστε τώρα
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        <div className="landing-hero-visual">
          <div className="landing-card-mock">
            <div className="mock-bar">
              <span className="mock-dot r" /><span className="mock-dot y" /><span className="mock-dot g" />
              <span className="mock-title">Απόφαση ΑΠ 142/2024</span>
            </div>
            <div className="mock-body">
              <div className="mock-line long" />
              <div className="mock-line mid" />
              <div className="mock-line short" />
              <div className="mock-highlight">
                <div className="mock-line long highlighted" />
                <div className="mock-line mid highlighted" />
              </div>
              <div className="mock-line mid" />
              <div className="mock-line long" />
            </div>
            <div className="mock-chat-bubble">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              Τι σημαίνει αυτή η ρήτρα;
            </div>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="landing-features">
        <p className="landing-section-label">Δυνατότητες</p>
        <h2 className="landing-section-title">Όλα όσα χρειάζεστε σε ένα εργαλείο</h2>

        <div className="landing-feature-grid">
          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <h3>Ανάλυση Εγγράφων</h3>
            <p>Ανεβάστε δικόγραφα, αποφάσεις και συμβόλαια. Το σύστημα τα αναλύει αυτόματα και εξάγει τα βασικά σημεία.</p>
          </div>

          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <h3>Έξυπνη Αναζήτηση</h3>
            <p>Αναζητήστε αποφάσεις με φυσική γλώσσα. Φιλτράρετε ανά κατηγορία, δικαστήριο ή θέμα με άμεσα αποτελέσματα.</p>
          </div>

          <div className="landing-feature-card">
            <div className="feature-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3>ΤΝ Νομικός Βοηθός</h3>
            <p>Ρωτήστε για οποιοδήποτε έγγραφο ή νομικό ζήτημα. Επισημάνετε κείμενο και λάβετε άμεση ερμηνεία.</p>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="landing-cta-section">
        <h2>Έτοιμοι να ξεκινήσετε;</h2>
        <p>Εισέλθετε στο σύστημα και αξιοποιήστε τη δύναμη της ΤΝ στη νομική σας πρακτική.</p>
        <button className="landing-btn-primary" onClick={onEnter}>
          Είσοδος στο σύστημα
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <div className="landing-footer-brand">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
          LexAI
        </div>
        <span>© 2024 Δικηγορικός Σύλλογος Αθηνών. Με επιφύλαξη παντός δικαιώματος.</span>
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

        /* Nav */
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
          font-size: 18px;
          font-weight: 700;
          letter-spacing: 0.5px;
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
        .landing-nav-cta:hover {
          border-color: var(--gold);
          color: var(--gold);
        }

        /* Hero */
        .landing-hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 72px 48px 80px;
          gap: 20px;
          flex-shrink: 0;
        }
        .landing-hero-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 11.5px;
          color: var(--gold);
          letter-spacing: 0.6px;
          text-transform: uppercase;
          background: rgba(201, 168, 76, 0.1);
          border: 1px solid rgba(201, 168, 76, 0.25);
          padding: 5px 14px;
          border-radius: 999px;
        }
        .landing-badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--gold);
          flex-shrink: 0;
        }
        .landing-headline {
          font-size: clamp(36px, 5.5vw, 62px);
          font-weight: 800;
          line-height: 1.12;
          color: var(--white);
          letter-spacing: -1px;
          max-width: 720px;
        }
        .landing-headline-accent {
          color: var(--gold);
        }
        .landing-sub {
          font-size: 15.5px;
          line-height: 1.65;
          color: rgba(212, 219, 232, 0.7);
          max-width: 520px;
        }
        .landing-actions {
          display: flex;
          gap: 12px;
          margin-top: 8px;
        }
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
          letter-spacing: 0.2px;
        }
        .landing-btn-primary:hover {
          background: var(--gold-light);
          transform: translateY(-1px);
        }

        /* Mock card */
        .landing-hero-visual {
          margin-top: 16px;
          width: 100%;
          max-width: 440px;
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
        .mock-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .mock-dot.r { background: #ff5f57; }
        .mock-dot.y { background: #febc2e; }
        .mock-dot.g { background: #28c840; }
        .mock-title {
          margin-left: 6px;
          font-size: 11px;
          color: rgba(212,219,232,0.45);
        }
        .mock-body {
          padding: 16px 20px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .mock-line {
          height: 8px;
          border-radius: 4px;
          background: rgba(255,255,255,0.08);
        }
        .mock-line.long    { width: 100%; }
        .mock-line.mid     { width: 72%; }
        .mock-line.short   { width: 48%; }
        .mock-highlight {
          background: rgba(201, 168, 76, 0.12);
          border-left: 2px solid var(--gold);
          padding: 8px 10px;
          border-radius: 2px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .mock-line.highlighted {
          background: rgba(201, 168, 76, 0.35);
        }
        .mock-chat-bubble {
          margin: 0 20px 16px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          background: var(--navy-light);
          border: 1px solid var(--navy-border);
          border-radius: var(--radius);
          padding: 8px 14px;
          font-size: 12px;
          color: var(--gold);
          align-self: flex-start;
        }

        /* Features */
        .landing-features {
          padding: 64px 48px;
          background: var(--cream);
          color: var(--text-main);
          text-align: center;
          flex-shrink: 0;
        }
        .landing-section-label {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: var(--gold-dim);
          margin-bottom: 10px;
        }
        .landing-section-title {
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 700;
          color: var(--navy);
          margin-bottom: 40px;
        }
        .landing-feature-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
          max-width: 900px;
          margin: 0 auto;
          text-align: left;
        }
        .landing-feature-card {
          background: var(--white);
          border: 1px solid var(--cream-dark);
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-sm);
        }
        .landing-feature-card h3 {
          font-size: 15px;
          font-weight: 600;
          color: var(--navy);
          margin: 12px 0 8px;
        }
        .landing-feature-card p {
          font-size: 13.5px;
          color: var(--text-muted);
          line-height: 1.6;
        }
        .feature-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius);
          background: rgba(15, 31, 61, 0.06);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--navy);
        }

        /* CTA section */
        .landing-cta-section {
          padding: 64px 48px;
          background: var(--navy-mid);
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
          flex-shrink: 0;
        }
        .landing-cta-section h2 {
          font-size: clamp(22px, 3vw, 30px);
          font-weight: 700;
          color: var(--white);
        }
        .landing-cta-section p {
          font-size: 14.5px;
          color: rgba(212,219,232,0.65);
          max-width: 420px;
          line-height: 1.6;
        }

        /* Footer */
        .landing-footer {
          padding: 20px 48px;
          background: var(--navy);
          border-top: 1px solid rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-shrink: 0;
        }
        .landing-footer-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--gold);
          font-size: 14px;
          font-weight: 600;
        }
        .landing-footer span {
          font-size: 11.5px;
          color: rgba(212,219,232,0.3);
        }

        @media (max-width: 600px) {
          .landing-nav { padding: 14px 20px; }
          .landing-hero { padding: 48px 20px 56px; }
          .landing-features { padding: 48px 20px; }
          .landing-cta-section { padding: 48px 20px; }
          .landing-footer {
            padding: 16px 20px;
            flex-direction: column;
            gap: 8px;
            text-align: center;
          }
        }
      `}</style>
    </div>
  )
}
