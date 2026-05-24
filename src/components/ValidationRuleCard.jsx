export default function ValidationRuleCard({ rule, isPending, onToggle }) {
  return (
    <div style={{
      ...s.card,
      borderLeft: `4px solid ${rule.Active ? '#27ae60' : '#e74c3c'}`,
      outline: isPending ? '2px dashed #f39c12' : 'none',
    }}>
      <div style={s.header}>
        <span style={s.name}>{rule.ValidationName}</span>
        <span style={{ ...s.badge, background: rule.Active ? '#d4edda' : '#f8d7da', color: rule.Active ? '#155724' : '#721c24' }}>
          {rule.Active ? 'Active' : 'Inactive'}
        </span>
      </div>

      <p style={s.desc}>{rule.Description || 'No description available.'}</p>

      {rule.ErrorMessage && (
        <p style={s.error}>⚠️ {rule.ErrorMessage}</p>
      )}

      <div style={s.footer}>
        <span style={s.id}>ID: {rule.Id}</span>
        <div style={s.footerRight}>
          {isPending && <span style={s.pendingTag}>pending deploy</span>}
          <button
            style={rule.Active ? s.deactivateBtn : s.activateBtn}
            onClick={onToggle}
          >
            {rule.Active ? 'Deactivate' : 'Activate'}
          </button>
        </div>
      </div>
    </div>
  )
}

const s = {
  card: {
    background: '#fff',
    borderRadius: '10px',
    padding: '18px',
    boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '10px',
    gap: '8px',
  },
  name: { fontSize: '14px', fontWeight: '700', color: '#032D60', lineHeight: '1.4' },
  badge: {
    fontSize: '11px',
    padding: '3px 10px',
    borderRadius: '20px',
    fontWeight: '600',
    whiteSpace: 'nowrap',
  },
  desc: { fontSize: '13px', color: '#555', lineHeight: '1.5', marginBottom: '10px' },
  error: { fontSize: '12px', color: '#856404', background: '#fff3cd', padding: '6px 10px', borderRadius: '6px', marginBottom: '10px' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' },
  id: { fontSize: '11px', color: '#aaa', fontFamily: 'monospace' },
  footerRight: { display: 'flex', alignItems: 'center', gap: '8px' },
  pendingTag: { fontSize: '11px', color: '#856404', background: '#fff3cd', padding: '2px 8px', borderRadius: '4px', fontWeight: '600' },
  activateBtn: { background: '#d4edda', color: '#155724', border: 'none', padding: '6px 14px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
  deactivateBtn: { background: '#f8d7da', color: '#721c24', border: 'none', padding: '6px 14px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' },
}
