import ValidationRulesList from './ValidationRulesList'

export default function Dashboard({ auth, onLogout }) {
  const orgName = auth.instanceUrl?.replace('https://', '') || 'Your Org'

  return (
    <div style={s.root}>
      {/* Header */}
      <header style={s.header}>
        <div style={s.headerLeft}>
          <span style={s.logo}>⚡ SF Validation Manager</span>
        </div>
        <div style={s.headerRight}>
          <span style={s.orgBadge}>🔗 {orgName}</span>
          <button style={s.logoutBtn} onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Body */}
      <main style={s.main}>
        <ValidationRulesList />
      </main>
    </div>
  )
}

const s = {
  root: { minHeight: '100vh', background: '#f0f4f8' },
  header: {
    background: '#032D60',
    color: '#fff',
    padding: '14px 28px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  headerLeft: {},
  logo: { fontSize: '18px', fontWeight: '700' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '14px' },
  orgBadge: {
    fontSize: '12px',
    background: 'rgba(255,255,255,0.12)',
    padding: '5px 12px',
    borderRadius: '20px',
    opacity: 0.9,
  },
  logoutBtn: {
    background: 'transparent',
    border: '1px solid rgba(255,255,255,0.45)',
    color: '#fff',
    padding: '6px 14px',
    borderRadius: '6px',
    fontSize: '13px',
    cursor: 'pointer',
  },
  main: { padding: '28px 24px', maxWidth: '1100px', margin: '0 auto' },
}
