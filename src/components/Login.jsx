export default function Login({ onLogin }) {
  return (
    <div style={s.page}>
      <div style={s.card}>
        {/* Logo */}
        <div style={s.logoWrap}>
          <div style={s.logoIcon}>⚡</div>
        </div>

        <h1 style={s.title}>SF Validation Manager</h1>
        <p style={s.sub}>
          Connect your Salesforce Developer Org to view, toggle, and deploy
          validation rules — all from one place.
        </p>

        <button style={s.loginBtn} onClick={onLogin}>
          🔐&nbsp; Login with Salesforce
        </button>

        <div style={s.divider} />

        <p style={s.note}>
          Uses OAuth 2.0 Implicit Flow — no password stored.
        </p>
        <p style={s.note}>
          Requires a Connected App with <code>api</code> + <code>full</code> scopes.
        </p>
      </div>
    </div>
  )
}

const s = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #032D60 0%, #0070D2 100%)',
    padding: '20px',
  },
  card: {
    background: '#fff',
    borderRadius: '16px',
    padding: '40px 36px',
    maxWidth: '400px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
  },
  logoWrap: { marginBottom: '12px' },
  logoIcon: { fontSize: '36px' },
  title: {
    fontSize: '22px',
    fontWeight: '700',
    color: '#032D60',
    marginBottom: '10px',
  },
  sub: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '28px',
  },
  loginBtn: {
    width: '100%',
    background: '#0070D2',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  divider: {
    borderTop: '1px solid #eee',
    margin: '24px 0 16px',
  },
  note: {
    fontSize: '12px',
    color: '#888',
    marginBottom: '6px',
    lineHeight: '1.5',
  },
}
