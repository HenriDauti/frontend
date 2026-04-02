import { useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

function App() {
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const callBackend = async () => {
    setLoading(true)
    setError(null)
    setResponse(null)
    try {
      const res = await fetch(`${API_URL}/api/hello`)
      const data = await res.json()
      setResponse(data)
    } catch (e) {
      setError('Could not reach backend: ' + e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Deployment Test</h1>
      <p style={styles.subtitle}>Frontend: Netlify &nbsp;|&nbsp; Backend: Railway</p>

      <button style={styles.button} onClick={callBackend} disabled={loading}>
        {loading ? 'Calling backend...' : 'Call Spring Boot API'}
      </button>

      {response && (
        <div style={styles.success}>
          <p>✅ <strong>{response.message}</strong></p>
          <p>Status: {response.status}</p>
        </div>
      )}

      {error && (
        <div style={styles.error}>
          <p>❌ {error}</p>
        </div>
      )}

      <div style={styles.info}>
        <p>API URL: <code>{API_URL}</code></p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: '480px',
    margin: '80px auto',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    padding: '0 20px',
  },
  title: { fontSize: '2rem', marginBottom: '8px' },
  subtitle: { color: '#666', marginBottom: '32px' },
  button: {
    padding: '12px 28px',
    fontSize: '1rem',
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  success: {
    marginTop: '24px',
    padding: '16px',
    background: '#f0fdf4',
    border: '1px solid #86efac',
    borderRadius: '8px',
    color: '#166534',
  },
  error: {
    marginTop: '24px',
    padding: '16px',
    background: '#fef2f2',
    border: '1px solid #fca5a5',
    borderRadius: '8px',
    color: '#991b1b',
  },
  info: {
    marginTop: '32px',
    color: '#999',
    fontSize: '0.85rem',
  },
}

export default App
