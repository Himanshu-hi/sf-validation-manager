import { useState } from 'react'
import {
  getValidationRules,
  toggleValidationRule,
  deployAllRules,
} from '../services/salesforceApi'
import ValidationRuleCard from './ValidationRuleCard'

export default function ValidationRulesList() {
  const [rules, setRules] = useState([])
  const [pending, setPending] = useState({}) // { ruleId: newActiveValue }
  const [loading, setLoading] = useState(false)
  const [deploying, setDeploying] = useState(false)
  const [banner, setBanner] = useState(null) // { type, msg }
  const [fetched, setFetched] = useState(false)

  // ── Fetch rules from Salesforce ──────────────────────────────────────────
  const handleFetch = async () => {
    setLoading(true)
    setBanner({ type: 'info', msg: 'Fetching validation rules via Tooling API...' })
    try {
      const data = await getValidationRules()
      setRules(data)
      setPending({})
      setFetched(true)
      setBanner({ type: 'success', msg: `✅ ${data.length} validation rule(s) loaded from Account object.` })
    } catch (err) {
      setBanner({ type: 'error', msg: `❌ ${err.message}` })
    }
    setLoading(false)
  }

  // ── Toggle single rule (locally, not deployed yet) ───────────────────────
  const handleToggle = (ruleId, currentActive) => {
    const newVal = !currentActive
    setRules((prev) =>
      prev.map((r) => (r.Id === ruleId ? { ...r, Active: newVal } : r))
    )
    setPending((prev) => ({ ...prev, [ruleId]: newVal }))
  }

  // ── Enable / Disable all ─────────────────────────────────────────────────
  const handleToggleAll = (makeActive) => {
    setRules((prev) => prev.map((r) => ({ ...r, Active: makeActive })))
    const newPending = {}
    rules.forEach((r) => {
      newPending[r.Id] = makeActive
    })
    setPending(newPending)
    setBanner({
      type: 'warning',
      msg: `⚠️ ${rules.length} rules marked as ${makeActive ? 'Active' : 'Inactive'}. Click Deploy to apply.`,
    })
  }

  // ── Deploy all pending changes ───────────────────────────────────────────
  const handleDeploy = async () => {
    const pendingRules = rules.filter((r) => pending.hasOwnProperty(r.Id))
    if (pendingRules.length === 0) {
      setBanner({ type: 'info', msg: 'ℹ️ No pending changes to deploy.' })
      return
    }

    setDeploying(true)
    setBanner({ type: 'info', msg: `Deploying ${pendingRules.length} change(s) to Salesforce...` })

    try {
      await deployAllRules(pendingRules)
      setPending({})
      setBanner({
        type: 'success',
        msg: `✅ ${pendingRules.length} change(s) successfully deployed to Salesforce!`,
      })
    } catch (err) {
      setBanner({ type: 'error', msg: `❌ Deploy failed: ${err.message}` })
    }
    setDeploying(false)
  }

  const activeCount = rules.filter((r) => r.Active).length
  const pendingCount = Object.keys(pending).length

  return (
    <div>
      {/* Stats */}
      {fetched && (
        <div style={s.statsRow}>
          <StatCard label="Total Rules" value={rules.length} color="#0070D2" />
          <StatCard label="Active" value={activeCount} color="#27ae60" />
          <StatCard label="Inactive" value={rules.length - activeCount} color="#e74c3c" />
          <StatCard label="Pending Deploy" value={pendingCount} color="#f39c12" />
        </div>
      )}

      {/* Toolbar */}
      <div style={s.toolbar}>
        <button style={s.btnPrimary} onClick={handleFetch} disabled={loading}>
          {loading ? '⏳ Loading...' : '🔄 Get Validation Rules'}
        </button>

        {fetched && (
          <>
            <button style={s.btnSuccess} onClick={() => handleToggleAll(true)} disabled={loading}>
              ✅ Enable All
            </button>
            <button style={s.btnDanger} onClick={() => handleToggleAll(false)} disabled={loading}>
              ❌ Disable All
            </button>
            <button style={s.btnDeploy} onClick={handleDeploy} disabled={deploying || loading}>
              {deploying ? '⏳ Deploying...' : '🚀 Deploy Changes'}
            </button>
          </>
        )}
      </div>

      {/* Pending warning */}
      {pendingCount > 0 && (
        <div style={{ ...s.banner, ...s.bannerWarning }}>
          ⚠️ {pendingCount} unsaved change(s) — click <strong>Deploy Changes</strong> to push to Salesforce.
        </div>
      )}

      {/* Status banner */}
      {banner && (
        <div style={{ ...s.banner, ...s[`banner${banner.type.charAt(0).toUpperCase() + banner.type.slice(1)}`] }}>
          {banner.msg}
        </div>
      )}

      {/* Empty state */}
      {!fetched && !loading && (
        <div style={s.empty}>
          <div style={s.emptyIcon}>🔍</div>
          <p style={s.emptyTitle}>No rules loaded yet</p>
          <p style={s.emptySub}>Click "Get Validation Rules" to fetch from your Salesforce org.</p>
        </div>
      )}

      {/* Rules grid */}
      {fetched && rules.length > 0 && (
        <div style={s.grid}>
          {rules.map((rule) => (
            <ValidationRuleCard
              key={rule.Id}
              rule={rule}
              isPending={pending.hasOwnProperty(rule.Id)}
              onToggle={() => handleToggle(rule.Id, rule.Active)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, color }) {
  return (
    <div style={s.statCard}>
      <div style={{ ...s.statNum, color }}>{value}</div>
      <div style={s.statLabel}>{label}</div>
    </div>
  )
}

const s = {
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px',
    marginBottom: '20px',
  },
  statCard: {
    background: '#fff',
    borderRadius: '10px',
    padding: '16px',
    textAlign: 'center',
    boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
  },
  statNum: { fontSize: '28px', fontWeight: '700' },
  statLabel: { fontSize: '12px', color: '#888', marginTop: '4px' },

  toolbar: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '16px',
  },
  btnBase: {
    border: 'none',
    padding: '10px 18px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  get btnPrimary() { return { ...this.btnBase, background: '#0070D2', color: '#fff' } },
  get btnSuccess() { return { ...this.btnBase, background: '#27ae60', color: '#fff' } },
  get btnDanger()  { return { ...this.btnBase, background: '#e74c3c', color: '#fff' } },
  get btnDeploy()  { return { ...this.btnBase, background: '#f39c12', color: '#fff' } },

  banner: {
    padding: '12px 16px',
    borderRadius: '8px',
    marginBottom: '14px',
    fontSize: '14px',
  },
  bannerInfo:    { background: '#d1ecf1', color: '#0c5460' },
  bannerSuccess: { background: '#d4edda', color: '#155724' },
  bannerError:   { background: '#f8d7da', color: '#721c24' },
  bannerWarning: { background: '#fff3cd', color: '#856404' },

  empty: {
    textAlign: 'center',
    padding: '60px 20px',
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
  },
  emptyIcon:  { fontSize: '40px', marginBottom: '12px' },
  emptyTitle: { fontSize: '18px', fontWeight: '600', color: '#333', marginBottom: '8px' },
  emptySub:   { fontSize: '14px', color: '#888' },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '16px',
  },
}
