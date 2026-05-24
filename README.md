# SF Validation Manager

React app to manage Salesforce Account Validation Rules using Tooling API + OAuth 2.0.

## Setup

### 1. Salesforce Connected App
- Go to Setup → App Manager → New Connected App
- Enable OAuth, add callback URL: `http://localhost:3000/oauth/callback`
- Scopes: `api`, `full`, `refresh_token`
- Save and copy the **Consumer Key**

### 2. Add your credentials
Edit `.env`:
```
VITE_SF_CLIENT_ID=your_consumer_key_here
VITE_SF_REDIRECT_URI=http://localhost:3000/oauth/callback
```

### 3. Run
```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Vercel
```bash
npm install -g vercel
vercel
```
Update callback URL in Salesforce Connected App to your Vercel domain.
Also add your domain to Setup → CORS whitelist.
