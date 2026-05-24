const SF_LOGIN_URL = 'https://login.salesforce.com'

// ─── AUTH ────────────────────────────────────────────────────────────────────

export const salesforceAuth = {
  login() {
    const params = new URLSearchParams({
      response_type: 'token',
      client_id: import.meta.env.VITE_SF_CLIENT_ID,
      redirect_uri: import.meta.env.VITE_SF_REDIRECT_URI,
      scope: 'api refresh_token full',
      prompt: 'login',
    })
    window.location.href = `${SF_LOGIN_URL}/services/oauth2/authorize?${params}`
  },

  parseTokenFromHash() {
    const hash = window.location.hash.substring(1)
    const params = new URLSearchParams(hash)
    if (!params.get('access_token')) return null

    const auth = {
      accessToken: params.get('access_token'),
      instanceUrl: decodeURIComponent(params.get('instance_url') || ''),
      tokenType: params.get('token_type'),
    }
    localStorage.setItem('sf_auth', JSON.stringify(auth))
    window.history.replaceState(null, '', window.location.pathname)
    return auth
  },

  getAuth() {
    const raw = localStorage.getItem('sf_auth')
    return raw ? JSON.parse(raw) : null
  },

  logout() {
    localStorage.removeItem('sf_auth')
    window.location.href = '/'
  },
}

// ─── API HELPERS ─────────────────────────────────────────────────────────────

function getHeaders() {
  const auth = salesforceAuth.getAuth()
  return {
    Authorization: `Bearer ${auth.accessToken}`,
    'Content-Type': 'application/json',
  }
}

function getBaseUrl() {
  const auth = salesforceAuth.getAuth()
  return `${auth.instanceUrl}/services/data/v59.0`
}

// ─── VALIDATION RULES ────────────────────────────────────────────────────────

export async function getValidationRules() {
  const query = `
    SELECT Id, ValidationName, Active, Description,
           ErrorMessage, ErrorDisplayField,
           EntityDefinition.QualifiedApiName
    FROM ValidationRule
    WHERE EntityDefinition.QualifiedApiName = 'Account'
  `
  const res = await fetch(
    `${getBaseUrl()}/tooling/query?q=${encodeURIComponent(query)}`,
    { headers: getHeaders() }
  )

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err[0]?.message || 'Failed to fetch validation rules')
  }

  const data = await res.json()
  return data.records || []
}

export async function toggleValidationRule(ruleId, isActive) {
  const res = await fetch(
    `${getBaseUrl()}/tooling/sobjects/ValidationRule/${ruleId}`,
    {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({
        Metadata: { active: isActive },
      }),
    }
  )

  if (!res.ok) {
    const text = await res.text()
    throw new Error(`Failed to update rule ${ruleId}: ${text}`)
  }
  return true
}

export async function deployAllRules(rules) {
  const results = await Promise.allSettled(
    rules.map((rule) => toggleValidationRule(rule.Id, rule.Active))
  )

  const failed = results.filter((r) => r.status === 'rejected')
  if (failed.length > 0) {
    throw new Error(`${failed.length} rule(s) failed to deploy`)
  }
  return true
}
