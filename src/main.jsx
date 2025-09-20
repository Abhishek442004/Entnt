import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import '../src/styles/global.css'


// Initialize MSW for API mocking
async function enableMocking() {
  if (typeof window === 'undefined') {
    return
  }

  const { worker } = await import('./services/mockApi.js')
  return worker.start({
    onUnhandledRequest: 'bypass',
  })
}

enableMocking().then(() => {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})