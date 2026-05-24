import { useEffect, useState } from 'react'
import { salesforceAuth } from './services/salesforceApi'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

export default function App() {
  const [auth, setAuth] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Returning from Salesforce OAuth redirect?
    if (window.location.hash.includes('access_token')) {
      const parsed = salesforceAuth.parseTokenFromHash()
      if (parsed) {
        setAuth(parsed)
        setLoading(false)
        return
      }
    }
    // Already logged in?
    const existing = salesforceAuth.getAuth()
    setAuth(existing)
    setLoading(false)
  }, [])

  const handleLogout = () => {
    salesforceAuth.logout()
    setAuth(null)
  }

  if (loading) {
    return (
      <div style={styles.splash}>
        <p style={{ color: '#666' }}>Loading...</p>
      </div>
    )
  }

  return (
    <div style={styles.root}>
      {auth ? (
        <Dashboard auth={auth} onLogout={handleLogout} />
      ) : (
        <Login onLogin={salesforceAuth.login} />
      )}
    </div>
  )
}

const styles = {
  root: { minHeight: '100vh' },
  splash: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}
