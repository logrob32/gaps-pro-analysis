import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Browser compatibility check
const isModernBrowser = () => {
  try {
    // Check for essential modern features
    return (
      typeof Promise !== 'undefined' &&
      typeof fetch !== 'undefined' &&
      typeof localStorage !== 'undefined' &&
      typeof URLSearchParams !== 'undefined'
    )
  } catch (e) {
    return false
  }
}

// Error boundary for better error handling
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '100vh',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          textAlign: 'center',
          padding: '20px'
        }}>
          <h1>Something went wrong</h1>
          <p>Please try refreshing the page or use a different browser.</p>
          <button 
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              marginTop: '10px'
            }}
          >
            Refresh Page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

// Initialize app with compatibility check
try {
  if (!isModernBrowser()) {
    throw new Error('Browser not supported')
  }

  const root = ReactDOM.createRoot(document.getElementById('root'))
  root.render(
    <React.StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </React.StrictMode>
  )
} catch (error) {
  console.error('Failed to initialize app:', error)
  
  // Fallback for unsupported browsers
  const rootElement = document.getElementById('root')
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        font-family: system-ui, -apple-system, sans-serif;
        text-align: center;
        padding: 20px;
      ">
        <h1>Browser Compatibility Issue</h1>
        <p>This application requires a modern browser. Please try:</p>
        <ul style="text-align: left; margin: 20px 0;">
          <li>Updating your Chrome browser to the latest version</li>
          <li>Clearing your browser cache and cookies</li>
          <li>Disabling browser extensions temporarily</li>
          <li>Trying an incognito/private browsing window</li>
        </ul>
        <button onclick="window.location.reload()" style="
          padding: 10px 20px;
          background-color: #007bff;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          margin-top: 10px;
        ">
          Try Again
        </button>
      </div>
    `
  }
}

